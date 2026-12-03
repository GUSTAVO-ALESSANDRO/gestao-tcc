import { useId } from "react";
import styles from "./ui.module.css";

export default function Pagination({ total, page, pageSize, onPageChange, onPageSizeChange, itemLabel }) {
    const id = useId();
    const showAll = pageSize === "all";
    const totalPages = showAll ? 1 : Math.max(1, Math.ceil(total / pageSize));
    const first = total === 0 ? 0 : showAll ? 1 : (page - 1) * pageSize + 1;
    const last = showAll ? total : Math.min(page * pageSize, total);

    return <div className={styles.pagination}>
        <p className={styles.range} role="status">Exibindo {first}–{last} de {total} {itemLabel}</p>
        <div className={styles.pageControls}>
            <label htmlFor={id}>Por página</label>
            <select id={id} className={`form-select ${styles.pageSize}`} value={pageSize}
                onChange={(event) => onPageSizeChange(event.target.value === "all" ? "all" : Number(event.target.value))}>
                {[10, 25, 50].map((size) => <option key={size} value={size}>{size}</option>)}
                <option value="all">Todos</option>
            </select>
            <button type="button" className={styles.pageButton} onClick={() => onPageChange(page - 1)}
                disabled={showAll || page <= 1} aria-label="Página anterior">Anterior</button>
            <span className={styles.pageNumber}>Página {page} de {totalPages}</span>
            <button type="button" className={styles.pageButton} onClick={() => onPageChange(page + 1)}
                disabled={showAll || page >= totalPages} aria-label="Próxima página">Próxima</button>
        </div>
    </div>;
}
