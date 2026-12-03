import styles from "./ui.module.css";

export default function ErrorState({ message }) {
    return <div className={`${styles.state} ${styles.error}`} role="alert">{message}</div>;
}
