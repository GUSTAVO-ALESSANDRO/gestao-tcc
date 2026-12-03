import apiClient from "@/lib/apiClient";

export async function listarAlunos() {
    const response = await apiClient.get("/alunos/");
    return response.data;
}

export async function buscarAlunos(search) {
    const response = await apiClient.get("/alunos/", { params: { search } });
    return response.data;
}

export async function consultarAluno(id) {
    const response = await apiClient.get(`/alunos/${encodeURIComponent(id)}/`);
    return response.data;
}

export async function listarCursos() {
    const response = await apiClient.get("/cursos/");
    return response.data;
}
