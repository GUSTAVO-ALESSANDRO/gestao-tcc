"use client";

import { TCC_STATUS_OPTIONS } from "@/lib/tccStatus";

// Renderiza barra de busca textual e filtro por status para a listagem de TCCs
export default function TccFilters({ search, onSearchChange, statusFilter, onStatusFilterChange, onClear }) {
	// Habilita o botão Limpar apenas quando há algum termo digitado ou status específico selecionado
	const hasActiveFilter = Boolean(search.trim()) || statusFilter !== "all";

	return (
		<div className="card bg-body-tertiary border shadow-sm mb-4">
			<div className="card-body">
				<div className="row g-2 align-items-center">
					<div className="col-12 col-md-6">
						<div className="input-group">
							<span className="input-group-text bg-body">
								<i className="fa-solid fa-magnifying-glass text-body-secondary" aria-hidden="true" />
							</span>
							<input
								type="text"
								className="form-control"
								placeholder="Buscar por título, aluno, orientador ou curso..."
								value={search}
								onChange={(e) => onSearchChange(e.target.value)}
							/>
						</div>
					</div>

					<div className="col-12 col-md-4">
						<select
							className="form-select"
							aria-label="Filtrar por status"
							value={statusFilter}
							onChange={(e) => onStatusFilterChange(e.target.value)}
						>
							<option value="all">Todos os status</option>
							{TCC_STATUS_OPTIONS.map((opt) => (
								<option key={opt.value} value={String(opt.value)}>
									{opt.value} - {opt.label}
								</option>
							))}
						</select>
					</div>

					<div className="col-12 col-md-2 d-grid">
						<button
							type="button"
							className="btn btn-outline-secondary"
							onClick={onClear}
							disabled={!hasActiveFilter}
						>
							<i className="fa-solid fa-eraser me-1" aria-hidden="true" />
							Limpar
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}