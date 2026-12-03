import apiClient from "@/lib/apiClient";

export async function listarProfessores() {
    const response = await apiClient.get("/professores/");
    return response.data;
}

export async function buscarProfessores(search) {
    const response = await apiClient.get("/professores/", { params: { search } });
    return response.data;
}

export async function consultarProfessor(id) {
    const response = await apiClient.get(`/professores/${encodeURIComponent(id)}/`);
    return response.data;
}

export async function listarDepartamentos() {
    const response = await apiClient.get("/departamentos/");
    return response.data;
}
