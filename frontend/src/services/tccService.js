import apiClient, { getApiErrorMessage } from "@/lib/apiClient";

// Monta um objeto FormData compatível com multipart/form-data no Django REST Framework
export function buildTccFormData(payload = {}, file = null) {
	const formData = new FormData();

	// Ignora valores nulos ou vazios para não sobrescrever campos opcionais com vazio
	Object.entries(payload).forEach(([key, value]) => {
		if (value !== undefined && value !== null && String(value).trim() !== "") {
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
		const response = await apiClient.get("/tccs/");
		const items = Array.isArray(response.data) ? response.data : response.data?.results || [];
		return { data: items, error: null };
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
		const response = await apiClient.get(`/tccs/${encodeURIComponent(id)}/`);
		return { data: response.data, error: null };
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
		const [alunosRes, professoresRes, cursosRes] = await Promise.all([
			apiClient.get("/alunos/"),
			apiClient.get("/professores/"),
			apiClient.get("/cursos/"),
		]);

		const normalizeList = (resData) => (Array.isArray(resData) ? resData : resData?.results || []);

		return {
			data: {
				alunos: normalizeList(alunosRes.data),
				professores: normalizeList(professoresRes.data),
				cursos: normalizeList(cursosRes.data),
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