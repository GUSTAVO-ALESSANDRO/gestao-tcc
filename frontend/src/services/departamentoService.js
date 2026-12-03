import apiClient from "@/lib/apiClient";

export async function listarDepartamentos() {
    const response = await apiClient.get("/departamentos/");
    return response.data;
}

export async function consultarDepartamento(id) {
    const response = await apiClient.get(`/departamentos/${encodeURIComponent(id)}/`);
    return response.data;
}
