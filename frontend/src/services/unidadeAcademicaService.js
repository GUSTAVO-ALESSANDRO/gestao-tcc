import apiClient from "@/lib/apiClient";

export async function listarUnidadesAcademicas() {
    const response = await apiClient.get("/unidades-academicas/");
    return response.data;
}

export async function consultarUnidadeAcademica(id) {
    const response = await apiClient.get(`/unidades-academicas/${encodeURIComponent(id)}/`);
    return response.data;
}
