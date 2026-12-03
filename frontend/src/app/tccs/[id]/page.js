"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { TCC_STATUS_OPTIONS, getTccStatusMeta } from "@/lib/tccStatus";
import { fetchTccById, getPdfUrl, updateTccStatus } from "@/services/tccService";

const KNOWN_DISPLAY_KEYS = new Set([
	"id",
	"titulo",
	"title",
	"aluno",
	"orientador",
	"professor",
	"curso",
	"status",
	"arquivo",
	"pdf",
	"arquivo_pdf",
	"resumo",
]);

// Formata valores simples ou objetos aninhados para exibição na tela de detalhe
function formatFieldValue(value) {
	if (value === null || value === undefined || value === "") return "Não informado";
	if (typeof value === "boolean") return value ? "Sim" : "Não";
	if (typeof value === "object") {
		return value.nome || value.titulo || value.name || JSON.stringify(value);
	}
	return String(value);
}

// Formata nomes de chaves extras do backend em rótulos legíveis
function formatExtraLabel(key) {
	return String(key)
		.replace(/[_-]+/g, " ")
		.replace(/\b\w/g, (char) => char.toUpperCase());
}

// Renderiza a tela de detalhe de um TCC por ID e a seção dedicada de alteração de status
export default function TccDetailPage() {
	const params = useParams();
	const id = params?.id;

	const [tcc, setTcc] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState("0");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [notFound, setNotFound] = useState(false);
	const [savingStatus, setSavingStatus] = useState(false);
	const [statusFeedback, setStatusFeedback] = useState(null);

	// Busca os dados do TCC pelo ID e trata respostas 404 ou falhas de conexão
	const loadTccDetail = async () => {
		if (!id) return;
		setLoading(true);
		setError(null);
		setNotFound(false);

		const result = await fetchTccById(id);

		if (result.error) {
			// Identifica registro inexistente quando a mensagem ou status indica 404
			const isNotFound =
				result.error.includes("404") || result.error.toLowerCase().includes("não encontrado");
			setNotFound(isNotFound);
			setError(isNotFound ? `TCC #${id} não encontrado.` : result.error);
		} else if (result.data) {
			setTcc(result.data);
			const statusMeta = getTccStatusMeta(result.data.status);
			setSelectedStatus(String(statusMeta.value ?? 0));
		}

		setLoading(false);
	};

	useEffect(() => {
		loadTccDetail();
	}, [id]);

	// Envia o novo status para a API e atualiza o badge e os dados exibidos na tela
	const handleStatusSubmit = async (event) => {
		event.preventDefault();
		if (!id || savingStatus) return;

		setSavingStatus(true);
		setStatusFeedback(null);

		const numericStatus = Number(selectedStatus);
		const result = await updateTccStatus(id, numericStatus);

		if (result.error) {
			setStatusFeedback({ type: "danger", message: result.error });
		} else {
			// Mescla resposta do backend para manter o badge e os demais campos sincronizados
			setTcc((prev) => ({ ...(prev || {}), ...(result.data || {}), status: numericStatus }));
			const updatedMeta = getTccStatusMeta(numericStatus);
			setStatusFeedback({
				type: "success",
				message: `Status atualizado para "${updatedMeta.label}".`,
			});
		}

		setSavingStatus(false);
	};

	const statusMeta = getTccStatusMeta(tcc?.status);
	const pdfUrl = tcc ? getPdfUrl(tcc) : null;
	const extraFields = tcc
		? Object.entries(tcc).filter(([key]) => !KNOWN_DISPLAY_KEYS.has(key))
		: [];

	return (
		<main className="container py-4 py-md-5">
			<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
				<div>
					<h1 className="h2 fw-bold mb-1">
						{tcc?.titulo || tcc?.title || `Detalhes do TCC #${id}`}
					</h1>
					<p className="text-body-secondary small mb-0">
						Consulta individual por ID: <code>/tccs/{id}</code>
					</p>
				</div>

				<div className="d-flex align-items-center gap-2">
					<Link href="/tccs" className="btn btn-outline-secondary">
						<i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
						Voltar para TCCs
					</Link>
				</div>
			</div>

			{loading && (
				<div className="card bg-body-tertiary border p-5 text-center" role="status">
					<div className="spinner-border text-primary mx-auto mb-3" aria-hidden="true" />
					<p className="text-body-secondary mb-0">Carregando informações do TCC...</p>
				</div>
			)}

			{!loading && error && (
				<div className={`alert ${notFound ? "alert-warning" : "alert-danger"} d-flex flex-wrap align-items-center justify-content-between gap-2`} role="alert">
					<span>
						<i className={`fa-solid ${notFound ? "fa-magnifying-glass-minus" : "fa-circle-exclamation"} me-2`} aria-hidden="true" />
						{error}
					</span>
					<div className="d-flex gap-2">
						{!notFound && (
							<button type="button" onClick={loadTccDetail} className="btn btn-sm btn-danger">
								Tentar novamente
							</button>
						)}
						<Link href="/tccs" className="btn btn-sm btn-outline-secondary">
							Ir para listagem
						</Link>
					</div>
				</div>
			)}

			{!loading && !error && tcc && (
				<div className="row g-4">
					<div className="col-12 col-lg-8">
						<div
							className="card bg-body-tertiary border shadow-sm"
							style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
						>
							<div className="card-header bg-transparent border-bottom d-flex flex-wrap align-items-center justify-content-between gap-2 py-3">
								<span className="fw-bold">Dados Completos do TCC</span>
								<span className={`badge ${statusMeta.badgeClass}`}>
									<i className={`fa-solid ${statusMeta.icon} me-1`} aria-hidden="true" />
									{statusMeta.label}
								</span>
							</div>

							<div className="card-body">
								<dl className="row mb-0">
									<dt className="col-sm-4 text-body-secondary">ID</dt>
									<dd className="col-sm-8 fw-semibold">#{tcc.id}</dd>

									<dt className="col-sm-4 text-body-secondary">Título</dt>
									<dd className="col-sm-8 fw-semibold">{formatFieldValue(tcc.titulo || tcc.title)}</dd>

									<dt className="col-sm-4 text-body-secondary">Aluno</dt>
									<dd className="col-sm-8">{formatFieldValue(tcc.aluno)}</dd>

									<dt className="col-sm-4 text-body-secondary">Orientador</dt>
									<dd className="col-sm-8">{formatFieldValue(tcc.orientador || tcc.professor)}</dd>

									<dt className="col-sm-4 text-body-secondary">Curso</dt>
									<dd className="col-sm-8">{formatFieldValue(tcc.curso)}</dd>

									<dt className="col-sm-4 text-body-secondary">Status atual</dt>
									<dd className="col-sm-8">
										<span className={`badge ${statusMeta.badgeClass}`}>
											<i className={`fa-solid ${statusMeta.icon} me-1`} aria-hidden="true" />
											{statusMeta.value} - {statusMeta.label}
										</span>
									</dd>

									{tcc.resumo && (
										<>
											<dt className="col-sm-4 text-body-secondary">Resumo</dt>
											<dd className="col-sm-8">{tcc.resumo}</dd>
										</>
									)}

									{extraFields.map(([key, val]) => (
										<div className="row mx-0 px-0" key={key}>
											<dt className="col-sm-4 text-body-secondary">{formatExtraLabel(key)}</dt>
											<dd className="col-sm-8">{formatFieldValue(val)}</dd>
										</div>
									))}

									<dt className="col-sm-4 text-body-secondary">Arquivo PDF</dt>
									<dd className="col-sm-8 mb-0">
										{pdfUrl ? (
											<a
												href={pdfUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="btn btn-sm btn-danger"
											>
												<i className="fa-solid fa-file-pdf me-1" aria-hidden="true" />
												Visualizar / Baixar PDF
											</a>
										) : (
											<span className="text-body-secondary">Nenhum arquivo PDF anexado</span>
										)}
									</dd>
								</dl>
							</div>
						</div>
					</div>

					<div className="col-12 col-lg-4">
						<div
							className="card bg-body-tertiary border shadow-sm"
							style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
						>
							<div className="card-header bg-transparent border-bottom py-3">
								<h2 className="h6 fw-bold mb-0">
									<i className="fa-solid fa-sliders me-2 text-primary" aria-hidden="true" />
									Alterar Status
								</h2>
							</div>
							<div className="card-body">
								<form onSubmit={handleStatusSubmit}>
									<label htmlFor="tcc-detail-status" className="form-label small fw-semibold">
										Novo status do TCC
									</label>
									<select
										id="tcc-detail-status"
										className="form-select mb-3"
										value={selectedStatus}
										onChange={(e) => setSelectedStatus(e.target.value)}
										disabled={savingStatus}
									>
										{TCC_STATUS_OPTIONS.map((opt) => (
											<option key={opt.value} value={String(opt.value)}>
												{opt.value}: {opt.label}
											</option>
										))}
									</select>

									<button
										type="submit"
										className="btn btn-primary w-100"
										disabled={savingStatus}
									>
										{savingStatus ? (
											<>
												<span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
												Salvando...
											</>
										) : (
											<>
												<i className="fa-solid fa-check me-1" aria-hidden="true" />
												Salvar Status
											</>
										)}
									</button>
								</form>

								{statusFeedback && (
									<div className={`alert alert-${statusFeedback.type} mt-3 mb-0 py-2 px-3 small`} role="alert">
										{statusFeedback.message}
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			)}
		</main>
	);
}