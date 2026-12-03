"use client";

import styles from "./Dashboard.module.css";

const statusNames = ["Aprovado", "Em Elaboração", "Enviado", "Reprovado"];
const statusStyles = {
    "aprovado": styles.success,
    "em elaboração": styles.warning,
    "enviado": styles.info,
    "reprovado": styles.danger,
};

export default function DashboardKpis({ totalGeral = 0, porStatus = {} }) {
    const entries = statusNames.map((name) => {
        const key = Object.keys(porStatus).find((item) => item.toLowerCase() === name.toLowerCase());
        return [name, key ? porStatus[key] : 0];
    });
    const extras = Object.entries(porStatus).filter(([label]) => !statusNames.some((name) => name.toLowerCase() === label.toLowerCase()));
    return <section className={styles.metrics} aria-label="Indicadores de TCCs">
        <div className={styles.metric}><span>Total de TCCs</span><strong>{totalGeral}</strong></div>
        {[...entries, ...extras].map(([label, value]) => <div className={`${styles.metric} ${statusStyles[label.toLowerCase()] || styles.neutral}`} key={label}>
            <span>{label}</span><strong>{value}</strong>
        </div>)}
    </section>;
}
