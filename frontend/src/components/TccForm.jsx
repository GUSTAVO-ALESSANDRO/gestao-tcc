"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TCC_STATUS_OPTIONS } from "@/lib/tccStatus";
import { fetchTccFormOptions } from "@/services/tccService";

// Formata o rótulo exibido nos selects de entidades relacionadas vindas da API
function formatOptionLabel(item, fallbackPrefix) {
	if (!item) return "";
	return item.nome || item.titulo || item.name || `${fallbackPrefix} #${item.id}`;
}

// Renderiza formulário de cadastro de TCC com validação de PDF e controle de envio
export default function TccForm({
	onSubmit,
	submitting = false,
	submitError = null,
	cancelHref = "/tccs",
}) {
	const [options, setOptions] = useState({ alunos: [], professores: [], cursos: [] });
	const [loadingOptions, setLoadingOptions] = useState(true);
	const [optionsError, setOptionsError] = useState(null);

	const [titulo, setTitulo] = useState("");
	const [resumo, setResumo] = useState("");
	const [alunoId, setAlunoId] = useState("");
	const [orientadorId, setOrientadorId] = useState("");
	const [cursoId, setCursoId] = useState("");
	const [status, setStatus] = useState("0");
	const [pdfFile, setPdfFile] = useState(null);
	const [fileError, setFileError] = useState(null);

	// Carrega alunos, professores e cursos em paralelo para popular os selects
	useEffect(() => {
		let active = true;

		async function loadOptions() {
			setLoadingOptions(true);
			setOptionsError(null);
			const result = await fetchTccFormOptions();

			if (!active) return;
			if (result.error) {
				setOptionsError(result.error);
			} else {
				setOptions(result.data);
			}
			setLoadingOptions(false);
		}

		loadOptions();
		return () => {
			active = false;
		};
	}, []);

	// Valida no cliente se o arquivo escolhido possui MIME type ou extensão .pdf
	const handleFileChange = (event) => {
		setFileError(null);
		const file = event.target.files?.[0] || null;

		if (!file) {
			setPdfFile(null);
			return;
		}

		const isPdfMime = file.type === "application/pdf";
		const isPdfExtension = file.name.toLowerCase().endsWith(".pdf");

		// Limpa a seleção e exibe erro claro caso o arquivo não seja PDF
		if (!isPdfMime && !isPdfExtension) {
			setPdfFile(null);
			setFileError("Arquivo inválido: selecione apenas um arquivo PDF (.pdf).");
			event.target.value = "";
			return;
		}

		setPdfFile(file);
	};

	// Monta os dados do formulário e delega a submissão via FormData ao componente pai
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (submitting || fileError) return;

		const payload = {
			titulo: titulo.trim(),
			resumo: resumo.trim(),
			aluno: alunoId,
			orientador: orientadorId,
			curso: cursoId,
			status: Number(status),
		};

		await onSubmit?.(payload, pdfFile);
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="card bg-body-tertiary border shadow-sm p-4"
			style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
		>
			{submitError && (
				<div className="alert alert-danger" role="alert">
					<i className="fa-solid fa-circle-exclamation me-2" aria-hidden="true" />
					{submitError}
				</div>
			)}

			{optionsError && (
				<div className="alert alert-warning" role="alert">
					<i className="fa-solid fa-triangle-exclamation me-2" aria-hidden="true" />
					{optionsError}
				</div>
			)}

			<div className="mb-3">
				<label htmlFor="tcc-titulo" className="form-label fw-semibold">
					Título do TCC *
				</label>
				<input
					id="tcc-titulo"
					type="text"
					className="form-control"
					placeholder="Digite o título do trabalho"
					value={titulo}
					onChange={(e) => setTitulo(e.target.value)}
					disabled={submitting}
					required
				/>
			</div>

			<div className="mb-3">
				<label htmlFor="tcc-resumo" className="form-label fw-semibold">
					Resumo / Descrição
				</label>
				<textarea
					id="tcc-resumo"
					rows={3}
					className="form-control"
					placeholder="Informações descritivas ou resumo do TCC (opcional)"
					value={resumo}
					onChange={(e) => setResumo(e.target.value)}
					disabled={submitting}
				/>
			</div>

			<div className="row g-3 mb-3">
				<div className="col-12 col-md-4">
					<label htmlFor="tcc-aluno" className="form-label fw-semibold">
						Aluno
					</label>
					<select
						id="tcc-aluno"
						className="form-select"
						value={alunoId}
						onChange={(e) => setAlunoId(e.target.value)}
						disabled={loadingOptions || submitting}
					>
						<option value="">Selecione um aluno</option>
						{options.alunos.map((aluno) => (
							<option key={aluno.id} value={aluno.id}>
								{formatOptionLabel(aluno, "Aluno")}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-orientador" className="form-label fw-semibold">
						Orientador
					</label>
					<select
						id="tcc-orientador"
						className="form-select"
						value={orientadorId}
						onChange={(e) => setOrientadorId(e.target.value)}
						disabled={loadingOptions || submitting}
					>
						<option value="">Selecione um orientador</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatOptionLabel(prof, "Professor")}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-curso" className="form-label fw-semibold">
						Curso
					</label>
					<select
						id="tcc-curso"
						className="form-select"
						value={cursoId}
						onChange={(e) => setCursoId(e.target.value)}
						disabled={loadingOptions || submitting}
					>
						<option value="">Selecione um curso</option>
						{options.cursos.map((curso) => (
							<option key={curso.id} value={curso.id}>
								{formatOptionLabel(curso, "Curso")}
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="row g-3 mb-4">
				<div className="col-12 col-md-5">
					<label htmlFor="tcc-status" className="form-label fw-semibold">
						Status inicial
					</label>
					<select
						id="tcc-status"
						className="form-select"
						value={status}
						onChange={(e) => setStatus(e.target.value)}
						disabled={submitting}
					>
						{TCC_STATUS_OPTIONS.map((opt) => (
							<option key={opt.value} value={String(opt.value)}>
								{opt.value} - {opt.label}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-7">
					<label htmlFor="tcc-arquivo-pdf" className="form-label fw-semibold">
						Arquivo do TCC (PDF)
					</label>
					<input
						id="tcc-arquivo-pdf"
						type="file"
						accept="application/pdf,.pdf"
						className={`form-control ${fileError ? "is-invalid" : ""}`}
						onChange={handleFileChange}
						disabled={submitting}
					/>
					<div className="form-text">
						Envio via <code>multipart/form-data</code> (<code>FormData</code>). Apenas arquivos <strong>.pdf</strong>.
					</div>

					{fileError && (
						<div className="invalid-feedback d-block" role="alert">
							<i className="fa-solid fa-triangle-exclamation me-1" aria-hidden="true" />
							{fileError}
						</div>
					)}

					{!fileError && pdfFile && (
						<div className="small text-success mt-1">
							<i className="fa-solid fa-file-pdf me-1" aria-hidden="true" />
							Arquivo selecionado: <strong>{pdfFile.name}</strong>
						</div>
					)}
				</div>
			</div>

			<div className="d-flex justify-content-end gap-2 border-top pt-3">
				<Link href={cancelHref} className="btn btn-outline-secondary">
					Cancelar
				</Link>
				<button
					type="submit"
					className="btn btn-primary"
					disabled={submitting || Boolean(fileError)}
				>
					{submitting ? (
						<>
							<span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
							Salvando...
						</>
					) : (
						<>
							<i className="fa-solid fa-floppy-disk me-1" aria-hidden="true" />
							Salvar TCC
						</>
					)}
				</button>
			</div>
		</form>
	);
}