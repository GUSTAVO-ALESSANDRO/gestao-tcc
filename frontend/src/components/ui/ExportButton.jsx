import styles from "./ExportButton.module.css";

export default function ExportButton({ onClick, disabled }) {
    return <button type="button" className={`btn ${styles.button}`}
        onClick={onClick} disabled={disabled}>
        <i className="fa-solid fa-download me-2" aria-hidden="true" />Exportar CSV
    </button>;
}
