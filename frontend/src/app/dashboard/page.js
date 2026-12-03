"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchTccStatistics } from "@/services/dashboardService";
import DashboardKpis from "@/components/DashboardKpis";
import DashboardCharts from "@/components/DashboardCharts";

// Renderiza a página do Dashboard de Estatísticas integrada ao endpoint /tccs/estatisticas/
export default function DashboardPage() {
	const [stats, setStats] = useState({
		totalGeral: 0,
		porStatus: {},
		porOrientador: {},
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
				<div>
					<h1 className="h2 fw-bold mb-1">Dashboard de Estatísticas</h1>
				</div>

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

			{loading && (
				<div className="card bg-body-tertiary border p-5 text-center my-4">
					<div className="spinner-border text-primary mx-auto mb-3" role="status">
						<span className="visually-hidden">Carregando estatísticas...</span>
					</div>
					<p className="text-body-secondary mb-0">Carregando dados estatísticos...</p>
				</div>
			)}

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
					<DashboardCharts porStatus={stats.porStatus} porOrientador={stats.porOrientador} />
				</>
			)}
		</main>
	);
}
