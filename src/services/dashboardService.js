import apiClient, { getApiErrorMessage } from "@/lib/apiClient";

// Verifica se o endpoint raiz da API está online e acessível
export async function checkApiHealth() {
	try {
		const response = await apiClient.get("/");
		return {
			online: true,
			endpoints: response.data || {},
			error: null,
		};
	} catch (error) {
		return {
			online: false,
			endpoints: {},
			error: getApiErrorMessage(error, "API indisponível no momento."),
		};
	}
}

// Busca e normaliza os dados estatísticos de TCCs no endpoint /tccs/estatisticas/
export async function fetchTccStatistics() {
	try {
		const response = await apiClient.get("/tccs/estatisticas/");
		const data = response.data || {};

		// Garante tipos numéricos e objetos seguros mesmo com campos ausentes na resposta
		return {
			data: {
				totalGeral: Number(data.total_geral ?? 0),
				porStatus: data.por_status && typeof data.por_status === "object" ? data.por_status : {},
				porOrientador: data.por_orientador && typeof data.por_orientador === "object" ? data.por_orientador : {},
			},
			error: null,
		};
	} catch (error) {
		return {
			data: null,
			error: getApiErrorMessage(error, "Falha ao carregar estatísticas de TCCs."),
		};
	}
}