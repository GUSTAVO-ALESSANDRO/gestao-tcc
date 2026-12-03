import styles from "./ui.module.css";

export default function DataTable({ columns, rows, caption, getRowKey }) {
    return <div className={`table-responsive ${styles.tableWrap}`}>
        <table className={`table align-middle mb-0 ${styles.table}`}>
            <caption className="visually-hidden">{caption}</caption>
            <thead><tr>{columns.map((column) => <th key={column.key} scope="col">{column.label}</th>)}</tr></thead>
            <tbody>{rows.map((row) => <tr key={getRowKey(row)}>
                {columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>)}
            </tr>)}</tbody>
        </table>
    </div>;
}
