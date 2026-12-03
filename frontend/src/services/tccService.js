import apiClient, { getApiErrorMessage } from "@/lib/apiClient";

function normalizeList(data) {
	return Array.isArray(data) ? data : data?.results || [];
}

function getRelationRecord(value, recordsById) {
	if (value === null || value === undefined || value === "") return null;
	if (typeof value === "object") {
		if (value.nome || value.name || value.titulo) return value;
		value = value.id;
	}
	return value === null || value === undefined ? null : recordsById.get(String(value)) || null;
}

function getRecordName(record) {
	return record?.nome || record?.name || record?.titulo || "";
}

async function fetchTccReferences() {
	const [alunosResponse, professoresResponse, cursosResponse] = await Promise.all([
		apiClient.get("/alunos/"),
		apiClient.get("/professores/"),
		apiClient.get("/cursos/"),
	]);
	const alunos = normalizeList(alunosResponse.data);
	const professores = normalizeList(professoresResponse.data);
	const cursos = normalizeList(cursosResponse.data);

	return {
		alunos,
		professores,
		cursos,
		alunosById: new Map(alunos.map((aluno) => [String(aluno.id), aluno])),
		professoresById: new Map(professores.map((professor) => [String(professor.id), professor])),
		cursosById: new Map(cursos.map((curso) => [String(curso.id), curso])),
	};
}

function addTccRelationNames(tcc, references) {
	const aluno = getRelationRecord(tcc.aluno, references.alunosById);
	const orientador = getRelationRecord(tcc.orientador || tcc.professor, references.professoresById);
	const coorientador = getRelationRecord(tcc.coorientador, references.professoresById);
	const presidente = getRelationRecord(tcc.presidente, references.professoresById);
	const primeiroMembro = getRelationRecord(tcc.primeiro_membro, references.professoresById);
	const segundoMembro = getRelationRecord(tcc.segundo_membro, references.professoresById);
	const curso = getRelationRecord(aluno?.curso ?? tcc.curso, references.cursosById);

	return {
		...tcc,
		aluno_nome: tcc.aluno_nome || getRecordName(aluno),
		orientador_nome: tcc.orientador_nome || getRecordName(orientador),
		coorientador_nome: tcc.coorientador_nome || getRecordName(coorientador),
		presidente_nome: tcc.presidente_nome || getRecordName(presidente),
		primeiro_membro_nome: tcc.primeiro_membro_nome || getRecordName(primeiroMembro),
		segundo_membro_nome: tcc.segundo_membro_nome || getRecordName(segundoMembro),
		curso_nome: tcc.curso_nome || getRecordName(curso),
	};
}

// Monta um objeto FormData compatível com multipart/form-data no Django REST Framework
export function buildTccFormData(payload = {}, file = null) {
	const formData = new FormData();

	// Preserva valores vazios para permitir limpar campos opcionais durante a edição
	Object.entries(payload).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			formData.append(key, value);
		}
	});

	// Anexa o arquivo PDF no campo "arquivo" esperado pelo endpoint de TCCs
	if (file) {
		formData.append("arquivo", file);
	}

	return formData;
}

// Resolve a URL completa do arquivo PDF mesmo quando a API retorna caminho relativo
export function getPdfUrl(tcc = {}) {
	const rawUrl = tcc.arquivo || tcc.pdf || tcc.arquivo_pdf || null;
	if (!rawUrl || typeof rawUrl !== "string") return null;

	if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
		return rawUrl;
	}

	// Remove o sufixo /api para montar URLs de mídia como /media/tccs/...
	const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
	const originBase = apiBase.replace(/\/api\/?$/, "");
	const normalizedPath = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;

	return `${originBase}${normalizedPath}`;
}

// Lista todos os TCCs cadastrados na API
export async function fetchTccs() {
	try {
		const [response, references] = await Promise.all([
			apiClient.get("/tccs/"),
			fetchTccReferences(),
		]);
		return {
			data: normalizeList(response.data).map((tcc) => addTccRelationNames(tcc, references)),
			error: null,
		};
	} catch (error) {
		return {
			data: [],
			error: getApiErrorMessage(error, "Erro ao carregar a lista de TCCs."),
		};
	}
}

// Busca um único TCC pelo seu ID
export async function fetchTccById(id) {
	try {
		const [response, references] = await Promise.all([
			apiClient.get(`/tccs/${encodeURIComponent(id)}/`),
			fetchTccReferences(),
		]);
		return { data: addTccRelationNames(response.data, references), error: null };
	} catch (error) {
		return {
			data: null,
			error: getApiErrorMessage(error, "Erro ao buscar detalhes do TCC."),
		};
	}
}

// Cadastra um novo TCC via POST usando FormData para suportar upload de PDF
export async function createTcc(payload, file = null) {
	try {
		const formData = buildTccFormData(payload, file);
		// Deixa o Axios/navegador definir o Content-Type com o boundary do multipart/form-data
		const response = await apiClient.post("/tccs/", formData);
		return { data: response.data, error: null };
	} catch (error) {
		return {
			data: null,
			error: getApiErrorMessage(error, "Erro ao cadastrar o TCC."),
		};
	}
}

// Atualiza um TCC existente por ID via PATCH ou PUT, usando FormData quando há novo PDF
export async function updateTcc(id, payload, file = null, method = "patch") {
	try {
		const hasFile = Boolean(file);
		const body = hasFile ? buildTccFormData(payload, file) : payload;
		const requestFn = method.toLowerCase() === "put" ? apiClient.put : apiClient.patch;
		const response = await requestFn(`/tccs/${encodeURIComponent(id)}/`, body);
		return { data: response.data, error: null };
	} catch (error) {
		return {
			data: null,
			error: getApiErrorMessage(error, "Erro ao atualizar o TCC."),
		};
	}
}

// Altera apenas o status numérico (0 a 3) de um TCC por ID
export async function updateTccStatus(id, statusValue) {
	try {
		const numericStatus = Number(statusValue);
		const response = await apiClient.patch(`/tccs/${encodeURIComponent(id)}/`, { status: numericStatus });
		return { data: response.data, error: null };
	} catch (error) {
		return {
			data: null,
			error: getApiErrorMessage(error, "Erro ao alterar o status do TCC."),
		};
	}
}

// Carrega alunos, professores e cursos em paralelo para popular os selects do formulário
export async function fetchTccFormOptions() {
	try {
		const references = await fetchTccReferences();

		return {
			data: {
				alunos: references.alunos,
				professores: references.professores,
				cursos: references.cursos,
			},
			error: null,
		};
	} catch (error) {
		return {
			data: { alunos: [], professores: [], cursos: [] },
			error: getApiErrorMessage(error, "Erro ao carregar opções de alunos, professores e cursos."),
		};
	}
}