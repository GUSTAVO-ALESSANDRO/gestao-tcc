import apiClient from "@/lib/apiClient";

export async function listarCursos() {
    const response = await apiClient.get("/cursos/");
    return response.data;
}

export async function consultarCurso(id) {
    const response = await apiClient.get(`/cursos/${encodeURIComponent(id)}/`);
    return response.data;
}
