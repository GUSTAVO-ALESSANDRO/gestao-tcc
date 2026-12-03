import styles from "./StatusBadge.module.css";

const statusStyles = {
    "0": styles.elaboracao,
    "1": styles.enviado,
    "2": styles.aprovado,
    "3": styles.reprovado,
};

const statusNames = {
    "0": "Em Elaboração",
    "1": "Enviado",
    "2": "Aprovado",
    "3": "Reprovado",
};

export default function StatusBadge({ status, label }) {
    return <span className={`${styles.badge} ${statusStyles[String(status)] || styles.elaboracao}`}>
        {label || statusNames[String(status)] || String(status)}
    </span>;
}
