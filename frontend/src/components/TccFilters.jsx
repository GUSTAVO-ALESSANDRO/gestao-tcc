"use client";

import { useId } from "react";
import { TCC_STATUS_OPTIONS } from "@/lib/tccStatus";
import SearchBar from "@/components/ui/SearchBar";
import styles from "@/components/ui/ui.module.css";

// Renderiza barra de busca textual e filtro por status para a listagem de TCCs
export default function TccFilters({
	search,
	searchTerm,
	onSearchChange,
	onSearchSubmit,
	statusFilter,
	onStatusFilterChange,
	onClear,
}) {
	const statusId = useId();
	const hasActiveFilter = Boolean(search.trim() || searchTerm) || statusFilter !== "all";

	return (
		<section className={styles.panel} aria-label="Consulta de TCCs">
			<div className={styles.toolbar}>
				<div className={styles.filters}>
					<SearchBar
						value={search}
						onChange={onSearchChange}
						onSubmit={onSearchSubmit}
						label="Buscar por título, aluno, orientador ou curso"
						placeholder="Título, aluno, orientador ou curso"
					/>
					<div className={styles.filter}>
						<label htmlFor={statusId} className={styles.searchLabel}>Filtrar por status</label>
						<select
							id={statusId}
							className={`form-select ${styles.filterSelect}`}
							value={statusFilter}
							onChange={(event) => onStatusFilterChange(event.target.value)}
						>
							<option value="all">Todos os status</option>
							{TCC_STATUS_OPTIONS.map((option) => (
								<option key={option.value} value={String(option.value)}>
									{option.value} - {option.label}
								</option>
							))}
						</select>
					</div>
					<button
						type="button"
						className={`btn ${styles.clearButton}`}
						onClick={onClear}
						disabled={!hasActiveFilter}
					>
						Limpar
					</button>
				</div>
			</div>
		</section>
	);
}