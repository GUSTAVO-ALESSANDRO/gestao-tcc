import styles from "./Pessoas.module.css";

export default function Busca({ valor, onChange, onSubmit, rotulo }) {
    return (
        <form onSubmit={onSubmit} className={styles.search} role="search">
            <label htmlFor="busca-pessoas" className={styles.searchLabel}>Buscar por {rotulo.toLowerCase()}</label>
            <div className={`input-group ${styles.searchGroup}`}>
                <input id="busca-pessoas" type="search" className="form-control" value={valor}
                    onChange={(event) => onChange(event.target.value)} placeholder={rotulo} />
                <button className={`btn ${styles.searchButton}`} type="submit">
                    <i className="fa-solid fa-magnifying-glass me-2" aria-hidden="true" />Buscar
                </button>
            </div>
        </form>
    );
}
