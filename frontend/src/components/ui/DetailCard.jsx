import styles from "./ui.module.css";

export default function DetailCard({ title, fields }) {
    return <section className={`${styles.panel} ${styles.details}`} aria-label={title}>
        <div className={styles.sectionIntro}><h2>{title}</h2></div>
        <dl className={styles.fields}>{fields.map((field) => <div key={field.label} className={field.secondary ? styles.secondary : undefined}>
            <dt>{field.label}</dt><dd>{field.value}</dd>
        </div>)}</dl>
    </section>;
}
