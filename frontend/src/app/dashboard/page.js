"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchTccStatistics } from "@/services/dashboardService";
import DashboardKpis from "@/components/DashboardKpis";
import DashboardCharts from "@/components/DashboardCharts";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";

// Renderiza a página do Dashboard de Estatísticas integrada ao endpoint /tccs/estatisticas/
export default function DashboardPage() {
	const [stats, setStats] = useState({
		totalGeral: 0,
		porStatus: {},
		porOrientador: {},
		porCurso: {},
		porTipo: {},
	});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// Busca os dados mais recentes de estatísticas via Axios
	const loadStatistics = async () => {
		setLoading(true);
		setError(null);
		const result = await fetchTccStatistics();

		if (result.error) {
			setError(result.error);
		} else if (result.data) {
			setStats(result.data);
		}
		setLoading(false);
	};

	useEffect(() => {
		let active = true;
		fetchTccStatistics().then((result) => {
			if (!active) return;
			if (result.error) {
				setError(result.error);
			} else if (result.data) {
				setStats(result.data);
			}
			setLoading(false);
		});
		return () => { active = false; };
	}, []);

	return (
		<main className="container py-4 py-md-5">
			<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
				<PageHeader title="Dashboard de Estatísticas" description="Acompanhe os dados dos trabalhos de conclusão de curso." />

				<div className="d-flex align-items-center gap-2">
					<button
						type="button"
						onClick={loadStatistics}
						disabled={loading}
						className="btn btn-outline-primary"
					>
						<i className={`fa-solid fa-rotate-right me-1 ${loading ? "fa-spin" : ""}`} />
						Atualizar
					</button>
					<Link href="/tccs" className="btn btn-primary">
						<i className="fa-solid fa-list me-1" />
						Ver TCCs
					</Link>
				</div>
			</div>

			{loading && <LoadingState message="Carregando dados estatísticos..." />}

			{!loading && error && (
				<div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2" role="alert">
					<div>
						<i className="fa-solid fa-circle-exclamation me-2" />
						{error}
					</div>
					<button type="button" onClick={loadStatistics} className="btn btn-sm btn-danger">
						Tentar novamente
					</button>
				</div>
			)}

			{!loading && !error && (
				<>
					<DashboardKpis totalGeral={stats.totalGeral} porStatus={stats.porStatus} />
					<DashboardCharts porStatus={stats.porStatus} porOrientador={stats.porOrientador}
						porCurso={stats.porCurso} porTipo={stats.porTipo} />
				</>
			)}
		</main>
	);
}
