export const TCC_STATUS_OPTIONS = [
	{ value: 0, label: "Em Elaboração", badgeClass: "text-bg-warning text-dark", icon: "fa-pen-to-square" },
	{ value: 1, label: "Enviado", badgeClass: "text-bg-info text-dark", icon: "fa-paper-plane" },
	{ value: 2, label: "Aprovado", badgeClass: "text-bg-success", icon: "fa-circle-check" },
	{ value: 3, label: "Reprovado", badgeClass: "text-bg-danger", icon: "fa-circle-xmark" },
];

// Converte código numérico (0-3) ou texto de status para os metadados visuais do Bootstrap
export function getTccStatusMeta(statusValue) {
	// Converte strings numéricas (como "2") para número antes de buscar na lista
	const numericValue = Number(statusValue);

	if (!Number.isNaN(numericValue)) {
		const byCode = TCC_STATUS_OPTIONS.find((item) => item.value === numericValue);
		if (byCode) return byCode;
	}

	if (typeof statusValue === "string") {
		const normalized = statusValue.trim().toLowerCase();
		const byLabel = TCC_STATUS_OPTIONS.find((item) => item.label.toLowerCase() === normalized);
		if (byLabel) return byLabel;
	}

	// Fallback seguro quando o valor de status ainda não existe ou difere do padrão
	return {
		value: statusValue ?? "",
		label: statusValue ? String(statusValue) : "Não informado",
		badgeClass: "text-bg-secondary",
		icon: "fa-circle-question",
	};
}