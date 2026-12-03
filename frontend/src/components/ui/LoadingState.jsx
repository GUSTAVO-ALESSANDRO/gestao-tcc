import styles from "./ui.module.css";

export default function LoadingState({ message = "Carregando dados..." }) {
    return <div className={styles.state} role="status"><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />{message}</div>;
}
