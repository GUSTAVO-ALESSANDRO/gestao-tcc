"use client";

import Link from "next/link";
import { TCC_STATUS_OPTIONS, getTccStatusMeta } from "@/lib/tccStatus";
import { getPdfUrl } from "@/services/tccService";

// Resolve nome exibível mesmo quando o serializer retorna objeto aninhado ou ID simples
function resolveEntityLabel(value, resolvedName, fallback = "—") {
	if (resolvedName) return resolvedName;
	if (!value) return fallback;
	if (typeof value === "object") {
		return value.nome || value.titulo || value.name || `ID #${value.id ?? "?"}`;
	}
	return String(value);
}

// Renderiza a tabela responsiva de TCCs com PDF, ações por ID e alteração rápida de status
export default function TccTable({ tccs = [], onQuickStatusChange, updatingId = null }) {
	return (
		<div className="card bg-body-tertiary border shadow-sm">
			<div className="table-responsive">
				<table className="table table-hover align-middle mb-0">
					<thead>
						<tr>
							<th scope="col" style={{ width: "75px" }}>ID</th>
							<th scope="col">Título</th>
							<th scope="col">Aluno</th>
							<th scope="col">Orientador</th>
							<th scope="col">Status</th>
							<th scope="col">Arquivo PDF</th>
							<th scope="col" className="text-end">Ações</th>
						</tr>
					</thead>
					<tbody>
						{tccs.map((tcc) => {
							const statusMeta = getTccStatusMeta(tcc.status);
							const pdfUrl = getPdfUrl(tcc);
							// Bloqueia apenas a linha do TCC que está salvando o status no momento
							const isUpdating = updatingId === tcc.id;

							return (
								<tr key={tcc.id}>
									<td className="fw-semibold">#{tcc.id}</td>
									<td>
										<Link href={`/tccs/${tcc.id}`} className="fw-semibold text-decoration-none">
											{tcc.titulo || tcc.title || `TCC #${tcc.id}`}
										</Link>
									</td>
									<td>{resolveEntityLabel(tcc.aluno, tcc.aluno_nome)}</td>
									<td>{resolveEntityLabel(tcc.orientador || tcc.professor, tcc.orientador_nome)}</td>
									<td>
										<div className="d-flex flex-column gap-1" style={{ minWidth: "160px" }}>
											<span className={`badge ${statusMeta.badgeClass} align-self-start`}>
												<i className={`fa-solid ${statusMeta.icon} me-1`} aria-hidden="true" />
												{statusMeta.label}
											</span>
											<select
												className="form-select form-select-sm"
												aria-label={`Alterar status do TCC ${tcc.id}`}
												value={statusMeta.value}
												disabled={isUpdating}
												onChange={(e) => onQuickStatusChange?.(tcc.id, Number(e.target.value))}
											>
												{TCC_STATUS_OPTIONS.map((opt) => (
													<option key={opt.value} value={opt.value}>
														{opt.value}: {opt.label}
													</option>
												))}
											</select>
										</div>
									</td>
									<td>
										{pdfUrl ? (
											<a
												href={pdfUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="btn btn-sm btn-outline-danger"
											>
												<i className="fa-solid fa-file-pdf me-1" aria-hidden="true" />
												Abrir / Baixar PDF
											</a>
										) : (
											<span className="text-body-secondary small">Sem PDF</span>
										)}
									</td>
									<td className="text-end">
										<Link
											href={`/tccs/${tcc.id}`}
											className="btn btn-sm btn-outline-primary"
											aria-label={`Ver detalhes do TCC ${tcc.id}`}
										>
											<i className="fa-solid fa-eye me-1" aria-hidden="true" />
											Detalhes
										</Link>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
}