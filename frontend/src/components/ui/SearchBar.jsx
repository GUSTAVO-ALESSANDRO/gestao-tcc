import { useId } from "react";
import styles from "./ui.module.css";

export default function SearchBar({ value, onChange, onSubmit, label, placeholder }) {
    const id = useId();
    return <form onSubmit={onSubmit} className={styles.search} role="search">
        <label htmlFor={id} className={styles.searchLabel}>{label}</label>
        <div className={`input-group ${styles.searchGroup}`}>
            <input id={id} type="search" className="form-control" value={value}
                onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
            <button className={`btn ${styles.searchButton}`} type="submit">
                <i className="fa-solid fa-magnifying-glass me-2" aria-hidden="true" />Buscar
            </button>
        </div>
    </form>;
}
