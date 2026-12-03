import { useId } from "react";
import styles from "./ui.module.css";

export default function FilterSelect({ label, value, onChange, options }) {
    const id = useId();

    return <div className={styles.filter}>
        <label htmlFor={id} className={styles.searchLabel}>{label}</label>
        <select id={id} className={`form-select ${styles.filterSelect}`} value={value}
            onChange={(event) => onChange(event.target.value)}>
            <option value="">Todos</option>
            {options.map((option) => <option key={option.id} value={option.id}>{option.nome}</option>)}
        </select>
    </div>;
}
