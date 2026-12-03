export default function Busca({ valor, onChange, onSubmit, rotulo }) {
    return (
        <form onSubmit={onSubmit} className="mb-4" role="search">
            <label htmlFor="busca-pessoas" className="form-label">Buscar por {rotulo.toLowerCase()}</label>
            <div className="input-group">
                <input id="busca-pessoas" type="search" className="form-control" value={valor}
                    onChange={(event) => onChange(event.target.value)} placeholder={rotulo} />
                <button className="btn btn-primary" type="submit">
                    <i className="fa-solid fa-magnifying-glass me-2" aria-hidden="true" />Buscar
                </button>
            </div>
        </form>
    );
}
