import styles from "./ui.module.css";

const collator = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });

export function sortRows(rows, columns, sorting) {
    if (!sorting.key) return rows;
    const column = columns.find((item) => item.key === sorting.key);
    if (!column?.sortable) return rows;
    const direction = sorting.direction === "desc" ? -1 : 1;

    return [...rows].sort((a, b) => {
        const first = column.sortValue ? column.sortValue(a) : a[column.key];
        const second = column.sortValue ? column.sortValue(b) : b[column.key];
        return direction * collator.compare(String(first ?? ""), String(second ?? ""));
    });
}

export default function DataTable({ columns, rows, caption, getRowKey, sorting, onSort }) {
    return <div className={`table-responsive ${styles.tableWrap}`}>
        <table className={`table align-middle mb-0 ${styles.table}`}>
            <caption className="visually-hidden">{caption}</caption>
            <thead><tr>{columns.map((column) => {
                const active = column.key === sorting?.key;
                return <th key={column.key} scope="col" aria-sort={column.sortable
                    ? active ? sorting.direction === "asc" ? "ascending" : "descending" : "none"
                    : undefined}>
                    {column.sortable ? <button type="button" className={styles.sortButton}
                        onClick={() => onSort(column.key)}>
                        {column.label}<span className={styles.sortIndicator} aria-hidden="true">
                            {active ? sorting.direction === "asc" ? "↑" : "↓" : "↕"}
                        </span>
                    </button> : column.label}
                </th>;
            })}</tr></thead>
            <tbody>{rows.map((row) => <tr key={getRowKey(row)}>
                {columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>)}
            </tr>)}</tbody>
        </table>
    </div>;
}
