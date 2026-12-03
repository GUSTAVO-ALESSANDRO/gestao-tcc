"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { fetchTccs, updateTccStatus } from "@/services/tccService";
import { getTccStatusMeta } from "@/lib/tccStatus";
import TccFilters from "@/components/TccFilters";
import TccTable from "@/components/TccTable";
import Pagination from "@/components/ui/Pagination";
import PageHeader from "@/components/ui/PageHeader";
import styles from "@/components/TccPages.module.css";
import ui from "@/components/ui/ui.module.css";

// Remove acentos e normaliza para minúsculas para comparar termos de forma equivalente
function normalizeText(value) {
	if (value === null || value === undefined) return "";
	return String(value)
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.trim();
}

// Concatena campos relevantes do TCC para busca textual por título, aluno, orientador ou curso
function buildSearchableText(tcc) {
	const extractText = (value) => {
		if (!value) return "";
		if (typeof value === "object") {
			return `${value.nome || ""} ${value.titulo || ""} ${value.name || ""}`;
		}
		return String(value);
	};

	const rawText = [
		tcc.id,
		tcc.titulo,
		tcc.title,
		tcc.aluno_nome,
		extractText(tcc.aluno),
		tcc.orientador_nome,
		extractText(tcc.orientador || tcc.professor),
		tcc.curso_nome,
		extractText(tcc.curso),
	]
		.filter(Boolean)
		.join(" ");

	return normalizeText(rawText);
}

// Renderiza a página de listagem, busca e gestão rápida de status dos TCCs
export default function TccsPage() {
	const [tccs, setTccs] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [feedback, setFeedback] = useState(null);
	const [search, setSearch] = useState("");
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [updatingId, setUpdatingId] = useState(null);
	const [page, setPage] = useState(1);
	const [pageSize, setPageSize] = useState(10);

	// Carrega a lista de TCCs a partir da API Django REST
	async function loadTccs() {
		setLoading(true);
		setError(null);
		setPage(1);
		const result = await fetchTccs();

		if (result.error) {
			setError(result.error);
		} else {
			setTccs(result.data);
		}
		setLoading(false);
	}

	// Executa a busca inicial na montagem cancelando atualizações se o componente desmontar
	useEffect(() => {
		let active = true;

		async function fetchInitial() {
			const result = await fetchTccs();
			if (!active) return;

			if (result.error) {
				setError(result.error);
			} else {
				setTccs(result.data);
			}
			setLoading(false);
		}

		fetchInitial();
		return () => {
			active = false;
		};
	}, []);

	// Altera o status de um TCC na API e atualiza o estado local com feedback visual
	async function handleQuickStatusChange(tccId, newStatus) {
		setUpdatingId(tccId);
		setFeedback(null);

		const result = await updateTccStatus(tccId, newStatus);
		if (result.error) {
			setFeedback({ type: "danger", message: result.error });
		} else {
			setTccs((prev) =>
				prev.map((item) => (item.id === tccId ? { ...item, ...(result.data || {}), status: newStatus } : item))
			);
			const meta = getTccStatusMeta(newStatus);
			setFeedback({
				type: "success",
				message: `Status do TCC #${tccId} alterado para "${meta.label}".`,
			});
		}

		setUpdatingId(null);
	}

	// Restaura busca textual e filtro de status para o estado inicial
	function handleClearFilters() {
		setSearch("");
		setSearchTerm("");
		setStatusFilter("all");
		setPage(1);
	}

	function handleSearch(event) {
		event.preventDefault();
		setSearchTerm(search.trim());
		setPage(1);
	}

	// Filtra os TCCs carregados ignorando acentos e diferenças de caixa
	const filteredTccs = useMemo(() => {
		const normalizedTerm = normalizeText(searchTerm);

		return tccs.filter((tcc) => {
			const statusMeta = getTccStatusMeta(tcc.status);
			const matchesStatus = statusFilter === "all" || String(statusMeta.value) === String(statusFilter);
			const matchesSearch = !normalizedTerm || buildSearchableText(tcc).includes(normalizedTerm);
			return matchesStatus && matchesSearch;
		});
	}, [tccs, searchTerm, statusFilter]);

	const visibleTccs = useMemo(() => {
		if (pageSize === "all") return filteredTccs;
		return filteredTccs.slice((page - 1) * pageSize, page * pageSize);
	}, [filteredTccs, page, pageSize]);

	return (
		<main className={`${styles.page} container py-4 py-md-5`}>
			<div className={styles.header}>
				<PageHeader title="TCCs" description="Consulte os trabalhos, visualize PDFs e acompanhe seus status." />

				<div className={styles.actions}>
					<button
						type="button"
						onClick={loadTccs}
						disabled={loading}
						className="btn btn-outline-secondary"
					>
						<i className={`fa-solid fa-rotate-right me-1 ${loading ? "fa-spin" : ""}`} aria-hidden="true" />
						Recarregar
					</button>
					<Link href="/tccs/novo" className="btn btn-primary">
						<i className="fa-solid fa-plus me-1" aria-hidden="true" />
						Novo TCC
					</Link>
				</div>
			</div>

			{feedback && (
				<div className={`alert alert-${feedback.type} alert-dismissible fade show`} role="alert">
					{feedback.message}
					<button
						type="button"
						className="btn-close"
						aria-label="Fechar aviso"
						onClick={() => setFeedback(null)}
					/>
				</div>
			)}

			<TccFilters
				search={search}
				searchTerm={searchTerm}
				onSearchChange={setSearch}
				onSearchSubmit={handleSearch}
				statusFilter={statusFilter}
				onStatusFilterChange={(value) => {
					setStatusFilter(value);
					setPage(1);
				}}
				onClear={handleClearFilters}
			/>

			{loading && (
				<div className={`${styles.statePanel} text-center`} role="status">
					<div className="spinner-border text-primary mx-auto mb-3" aria-hidden="true" />
					<p className="text-body-secondary mb-0">Carregando TCCs...</p>
				</div>
			)}

			{!loading && error && (
				<div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2" role="alert">
					<span>
						<i className="fa-solid fa-circle-exclamation me-2" aria-hidden="true" />
						{error}
					</span>
					<button type="button" onClick={loadTccs} className="btn btn-sm btn-danger">
						Tentar novamente
					</button>
				</div>
			)}

			{!loading && !error && filteredTccs.length === 0 && (
				<div className={`${styles.statePanel} text-center`}>
					<i className="fa-solid fa-folder-open fa-2x text-body-secondary mb-3" aria-hidden="true" />
					<h2 className="h6 fw-bold">Nenhum TCC encontrado</h2>
					<p className="text-body-secondary small mb-3">
						{tccs.length === 0
							? "Ainda não há TCCs cadastrados no sistema."
							: "Nenhum trabalho corresponde aos filtros aplicados."}
					</p>
					<div className="d-flex justify-content-center gap-2">
						{(search.trim() || statusFilter !== "all") && (
							<button type="button" onClick={handleClearFilters} className="btn btn-outline-secondary btn-sm">
								Limpar filtros
							</button>
						)}
						<Link href="/tccs/novo" className="btn btn-primary btn-sm">
							<i className="fa-solid fa-plus me-1" aria-hidden="true" />
							Novo TCC
						</Link>
					</div>
				</div>
			)}

			{!loading && !error && filteredTccs.length > 0 && (
				<section className={`${ui.panel} ${styles.tablePanel}`} aria-label="Resultados de TCCs">
					<p className={styles.resultCount}>
						<strong>{filteredTccs.length}</strong> {filteredTccs.length === 1 ? "TCC encontrado" : "TCCs encontrados"}
					</p>
					<TccTable
						tccs={visibleTccs}
						onQuickStatusChange={handleQuickStatusChange}
						updatingId={updatingId}
					/>
					<Pagination
						total={filteredTccs.length}
						page={page}
						pageSize={pageSize}
						onPageChange={setPage}
						onPageSizeChange={(value) => {
							setPageSize(value);
							setPage(1);
						}}
						itemLabel="TCC(s)"
					/>
				</section>
			)}
		</main>
	);
}
