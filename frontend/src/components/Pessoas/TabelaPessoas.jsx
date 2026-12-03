import Link from "next/link";
import { nomeRelacionado } from "./config";

export default function TabelaPessoas({ registros, relacionados, config }) {
    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
                <caption>Resultados de {config.titulo.toLowerCase()}</caption>
                <thead><tr>
                    <th scope="col">Nome</th>
                    {config.relacao === "curso" && <th scope="col">Matrícula</th>}
                    <th scope="col">{config.rotuloRelacao}</th><th scope="col">Ações</th>
                </tr></thead>
                <tbody>{registros.map((registro) => (
                    <tr key={registro.id}>
                        <td>{registro.nome}</td>
                        {config.relacao === "curso" && <td>{registro.matricula}</td>}
                        <td>{nomeRelacionado(registro, relacionados, config)}</td>
                        <td><Link className="btn btn-outline-primary btn-sm" href={`${config.rota}/${registro.id}`} aria-label={`Ver detalhes de ${registro.nome}`}>
                            <i className="fa-solid fa-eye me-2" aria-hidden="true" />Detalhes
                        </Link></td>
                    </tr>
                ))}</tbody>
            </table>
        </div>
    );
}
