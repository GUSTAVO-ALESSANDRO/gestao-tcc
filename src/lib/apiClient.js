import axios from "axios";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

// Instância centralizada do Axios para padronizar baseURL, timeout e cabeçalhos
const apiClient = axios.create({
	baseURL: apiUrl,
	// Limita a 10s para evitar requisições travadas se o backend demorar a responder
	timeout: 10000,
	headers: {
		Accept: "application/json",
	},
});

// Converte erros do Axios ou respostas do DRF em uma mensagem clara para o usuário
export function getApiErrorMessage(error, fallback = "Erro ao comunicar com a API.") {
	if (error?.response?.data) {
		const data = error.response.data;
		if (typeof data === "string") return data;
		// Extrai mensagens de erro padronizadas do Django REST Framework
		if (data.detail) return data.detail;
		if (data.message) return data.message;
	}
	// Sem resposta mas com requisição enviada indica falha de rede ou backend desligado
	if (error?.request) {
		return "Não foi possível conectar ao servidor da API. Verifique se o backend está rodando em http://127.0.0.1:8000.";
	}
	return error?.message || fallback;
}

export default apiClient;