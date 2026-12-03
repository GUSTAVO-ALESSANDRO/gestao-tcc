import styles from "./ui.module.css";

export default function PageHeader({ title, description, eyebrow }) {
    return <header className={styles.heading}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
    </header>;
}
