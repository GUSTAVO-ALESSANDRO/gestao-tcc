import styles from "./ui.module.css";

export default function EmptyState({ message = "Nenhum resultado encontrado." }) {
    return <div className={styles.state}>{message}</div>;
}
