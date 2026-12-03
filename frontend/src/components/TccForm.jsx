"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TCC_STATUS_OPTIONS } from "@/lib/tccStatus";
import { fetchTccFormOptions, getPdfUrl } from "@/services/tccService";

const TCC_TIPO_OPTIONS = [
	{ value: "MONOGRAFIA", label: "Monografia" },
	{ value: "RELATORIO_ESTAGIO", label: "Relatório de Estágio" },
	{ value: "RELATORIO_TECNICO", label: "Relatório Técnico" },
	{ value: "ARTIGO", label: "Artigo" },
];

const TCC_IDIOMA_OPTIONS = [
	{ value: "PT", label: "Português" },
	{ value: "EN", label: "Inglês" },
];

const TCC_SEMESTRE_OPTIONS = [
	"2020/1", "2020/2", "2021/1", "2021/2",
	"2022/1", "2022/2", "2023/1", "2023/2",
	"2024/1", "2024/2", "2025/1", "2025/2",
	"2026/1",
];

// Formata o rótulo exibido nos selects de alunos e professores
function formatPersonLabel(person) {
	if (!person) return "";
	return person.nome || `Registro #${person.id}`;
}

// Extrai o ID numérico/string de um campo relacional que pode vir como objeto ou ID direto
function extractRelationId(value) {
	if (value === null || value === undefined || value === "") return "";
	if (typeof value === "object") return String(value.id ?? "");
	return String(value);
}

// Verifica se o conteúdo inicial do arquivo começa com o cabeçalho padrão %PDF-
async function hasPdfHeader(file) {
	const buffer = await file.slice(0, 5).arrayBuffer();
	const bytes = new Uint8Array(buffer);
	const signature = String.fromCharCode(...bytes);
	return signature === "%PDF-";
}

// Renderiza formulário de cadastro/edição de TCC com validação de PDF e envio via FormData
export default function TccForm({
	initialData = null,
	onSubmit,
	submitting = false,
	submitError = null,
	submitLabel = "Salvar TCC",
	cancelHref = "/tccs",
}) {
	const [options, setOptions] = useState({ alunos: [], professores: [] });
	const [loadingOptions, setLoadingOptions] = useState(true);
	const [optionsError, setOptionsError] = useState(null);

	const [titulo, setTitulo] = useState(() => initialData?.titulo || initialData?.title || "");
	const [resumo, setResumo] = useState(() => initialData?.resumo || "");
	const [palavrasChave, setPalavrasChave] = useState(() => initialData?.palavras_chave || "");
	const [tipo, setTipo] = useState(() => initialData?.tipo || "MONOGRAFIA");
	const [idioma, setIdioma] = useState(() => initialData?.idioma || "PT");
	const [semestreDefesa, setSemestreDefesa] = useState(() => initialData?.semestre_letivo_defesa || "");
	const [alunoId, setAlunoId] = useState(() => extractRelationId(initialData?.aluno));
	const [orientadorId, setOrientadorId] = useState(() =>
		extractRelationId(initialData?.orientador ?? initialData?.professor)
	);
	const [coorientadorId, setCoorientadorId] = useState(() => extractRelationId(initialData?.coorientador));
	const [presidenteId, setPresidenteId] = useState(() => extractRelationId(initialData?.presidente));
	const [primeiroMembroId, setPrimeiroMembroId] = useState(() => extractRelationId(initialData?.primeiro_membro));
	const [segundoMembroId, setSegundoMembroId] = useState(() => extractRelationId(initialData?.segundo_membro));
	const [status, setStatus] = useState(() => String(initialData?.status ?? "0"));
	const [pdfFile, setPdfFile] = useState(null);
	const [fileError, setFileError] = useState(null);
	const [validatingFile, setValidatingFile] = useState(false);

	// Carrega alunos e professores para preencher os relacionamentos exigidos pelo modelo TCC
	useEffect(() => {
		let active = true;

		async function loadOptions() {
			const result = await fetchTccFormOptions();
			if (!active) return;

			if (result.error) {
				setOptionsError(result.error);
			} else {
				setOptions({
					alunos: result.data?.alunos || [],
					professores: result.data?.professores || [],
				});
			}
			setLoadingOptions(false);
		}

		loadOptions();
		return () => {
			active = false;
		};
	}, []);

	// Valida MIME type, extensão .pdf e cabeçalho %PDF- bloqueando arquivos inválidos
	async function handleFileChange(event) {
		setFileError(null);
		const input = event.target;
		const file = input.files?.[0] || null;

		if (!file) {
			setPdfFile(null);
			return;
		}

		setValidatingFile(true);
		let hasValidHeader;
		try {
			hasValidHeader = await hasPdfHeader(file);
		} catch {
			setPdfFile(null);
			setFileError("Não foi possível ler o arquivo selecionado.");
			input.value = "";
			setValidatingFile(false);
			return;
		}
		setValidatingFile(false);

		const isPdfMime = !file.type || file.type.toLowerCase() === "application/pdf";
		const isPdfExtension = file.name.toLowerCase().endsWith(".pdf");

		// Bloqueia o upload imediatamente se o arquivo não for um PDF autêntico
		if (!isPdfMime || !isPdfExtension || !hasValidHeader) {
			setPdfFile(null);
			setFileError("Upload bloqueado: o arquivo selecionado não é um PDF (.pdf) válido.");
			input.value = "";
			return;
		}

		setPdfFile(file);
	}

	// Monta os campos do TCC e envia os dados (e eventual PDF) ao componente pai
	async function handleSubmit(event) {
		event.preventDefault();
		if (submitting || validatingFile || fileError) return;

		const payload = {
			titulo: titulo.trim(),
			resumo: resumo.trim(),
			palavras_chave: palavrasChave.trim(),
			tipo,
			idioma,
			semestre_letivo_defesa: semestreDefesa,
			aluno: alunoId,
			orientador: orientadorId,
			coorientador: coorientadorId,
			presidente: presidenteId,
			primeiro_membro: primeiroMembroId,
			segundo_membro: segundoMembroId,
			status: String(status),
		};

		await onSubmit?.(payload, pdfFile);
	}

	const existingPdfUrl = initialData ? getPdfUrl(initialData) : null;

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
					Resumo / Descrição *
				</label>
				<textarea
					id="tcc-resumo"
					rows={3}
					className="form-control"
					placeholder="Resumo do trabalho de conclusão de curso"
					value={resumo}
					onChange={(e) => setResumo(e.target.value)}
					disabled={submitting}
					required
				/>
			</div>

			<div className="row g-3 mb-3">
				<div className="col-12 col-md-6">
					<label htmlFor="tcc-palavras-chave" className="form-label fw-semibold">
						Palavras-chave *
					</label>
					<input
						id="tcc-palavras-chave"
						type="text"
						className="form-control"
						placeholder="Ex.: web, django, nextjs"
						value={palavrasChave}
						onChange={(e) => setPalavrasChave(e.target.value)}
						disabled={submitting}
						required
					/>
				</div>

				<div className="col-12 col-sm-6 col-md-3">
					<label htmlFor="tcc-tipo" className="form-label fw-semibold">
						Tipo *
					</label>
					<select
						id="tcc-tipo"
						className="form-select"
						value={tipo}
						onChange={(e) => setTipo(e.target.value)}
						disabled={submitting}
						required
					>
						{TCC_TIPO_OPTIONS.map((opt) => (
							<option key={opt.value} value={opt.value}>
								{opt.label}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-sm-6 col-md-3">
					<label htmlFor="tcc-idioma" className="form-label fw-semibold">
						Idioma *
					</label>
					<select
						id="tcc-idioma"
						className="form-select"
						value={idioma}
						onChange={(e) => setIdioma(e.target.value)}
						disabled={submitting}
						required
					>
						{TCC_IDIOMA_OPTIONS.map((opt) => (
							<option key={opt.value} value={opt.value}>
								{opt.label}
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="row g-3 mb-3">
				<div className="col-12 col-md-4">
					<label htmlFor="tcc-aluno" className="form-label fw-semibold">
						Aluno *
					</label>
					<select
						id="tcc-aluno"
						className="form-select"
						value={alunoId}
						onChange={(e) => setAlunoId(e.target.value)}
						disabled={loadingOptions || submitting}
						required
					>
						<option value="">Selecione um aluno</option>
						{options.alunos.map((aluno) => (
							<option key={aluno.id} value={aluno.id}>
								{formatPersonLabel(aluno)}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-orientador" className="form-label fw-semibold">
						Orientador *
					</label>
					<select
						id="tcc-orientador"
						className="form-select"
						value={orientadorId}
						onChange={(e) => setOrientadorId(e.target.value)}
						disabled={loadingOptions || submitting}
						required
					>
						<option value="">Selecione um orientador</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatPersonLabel(prof)}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-coorientador" className="form-label fw-semibold">
						Coorientador
					</label>
					<select
						id="tcc-coorientador"
						className="form-select"
						value={coorientadorId}
						onChange={(e) => setCoorientadorId(e.target.value)}
						disabled={loadingOptions || submitting}
					>
						<option value="">Nenhum (opcional)</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatPersonLabel(prof)}
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="row g-3 mb-3">
				<div className="col-12 col-md-4">
					<label htmlFor="tcc-presidente" className="form-label fw-semibold">
						Presidente da Banca *
					</label>
					<select
						id="tcc-presidente"
						className="form-select"
						value={presidenteId}
						onChange={(e) => setPresidenteId(e.target.value)}
						disabled={loadingOptions || submitting}
						required
					>
						<option value="">Selecione o presidente</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatPersonLabel(prof)}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-primeiro-membro" className="form-label fw-semibold">
						Primeiro Membro *
					</label>
					<select
						id="tcc-primeiro-membro"
						className="form-select"
						value={primeiroMembroId}
						onChange={(e) => setPrimeiroMembroId(e.target.value)}
						disabled={loadingOptions || submitting}
						required
					>
						<option value="">Selecione o 1º membro</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatPersonLabel(prof)}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-md-4">
					<label htmlFor="tcc-segundo-membro" className="form-label fw-semibold">
						Segundo Membro *
					</label>
					<select
						id="tcc-segundo-membro"
						className="form-select"
						value={segundoMembroId}
						onChange={(e) => setSegundoMembroId(e.target.value)}
						disabled={loadingOptions || submitting}
						required
					>
						<option value="">Selecione o 2º membro</option>
						{options.professores.map((prof) => (
							<option key={prof.id} value={prof.id}>
								{formatPersonLabel(prof)}
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="row g-3 mb-4">
				<div className="col-12 col-sm-6 col-md-3">
					<label htmlFor="tcc-semestre" className="form-label fw-semibold">
						Semestre Defesa
					</label>
					<select
						id="tcc-semestre"
						className="form-select"
						value={semestreDefesa}
						onChange={(e) => setSemestreDefesa(e.target.value)}
						disabled={submitting}
					>
						<option value="">Não informado</option>
						{TCC_SEMESTRE_OPTIONS.map((sem) => (
							<option key={sem} value={sem}>
								{sem}
							</option>
						))}
					</select>
				</div>

				<div className="col-12 col-sm-6 col-md-3">
					<label htmlFor="tcc-status" className="form-label fw-semibold">
						Status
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

				<div className="col-12 col-md-6">
					<label htmlFor="tcc-arquivo-pdf" className="form-label fw-semibold">
						Arquivo do TCC (PDF)
					</label>
					<input
						id="tcc-arquivo-pdf"
						type="file"
						accept="application/pdf,.pdf"
						className={`form-control ${fileError ? "is-invalid" : ""}`}
						onChange={handleFileChange}
						disabled={submitting || validatingFile}
					/>
					<div className="form-text">
						Envio via <code>multipart/form-data</code> (<code>FormData</code>). Apenas arquivos <strong>.pdf</strong>.
					</div>

					{validatingFile && (
						<div className="small text-body-secondary mt-1">Validando arquivo PDF...</div>
					)}

					{fileError && (
						<div className="invalid-feedback d-block" role="alert">
							<i className="fa-solid fa-triangle-exclamation me-1" aria-hidden="true" />
							{fileError}
						</div>
					)}

					{!fileError && pdfFile && (
						<div className="small text-success mt-1">
							<i className="fa-solid fa-file-pdf me-1" aria-hidden="true" />
							Arquivo PDF válido selecionado: <strong>{pdfFile.name}</strong>
						</div>
					)}

					{!pdfFile && !fileError && existingPdfUrl && (
						<div className="small mt-1">
							<a href={existingPdfUrl} target="_blank" rel="noopener noreferrer">
								<i className="fa-solid fa-file-pdf me-1 text-danger" aria-hidden="true" />
								Visualizar PDF atual anexado
							</a>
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
					disabled={submitting || validatingFile || Boolean(fileError)}
				>
					{submitting ? (
						<>
							<span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
							Salvando...
						</>
					) : (
						<>
							<i className="fa-solid fa-floppy-disk me-1" aria-hidden="true" />
							{submitLabel}
						</>
					)}
				</button>
			</div>
		</form>
	);
}