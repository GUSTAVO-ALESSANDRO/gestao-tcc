import apiClient from "@/lib/apiClient";

export async function listarTccsRelacionados() {
    const response = await apiClient.get("/tccs/");
    return response.data;
}
