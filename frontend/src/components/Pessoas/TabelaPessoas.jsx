import Link from "next/link";
import styles from "./Pessoas.module.css";
import { nomeRelacionado } from "./config";

export default function TabelaPessoas({ registros, relacionados, config }) {
    return (
        <div className={`table-responsive ${styles.tableWrap}`}>
            <table className={`table align-middle mb-0 ${styles.table}`}>
                <caption className="visually-hidden">Resultados de {config.titulo.toLowerCase()}</caption>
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
                        <td><Link className={`btn btn-sm ${styles.detailButton}`} href={`${config.rota}/${registro.id}`} aria-label={`Ver detalhes de ${registro.nome}`}>
                            Detalhes
                        </Link></td>
                    </tr>
                ))}</tbody>
            </table>
        </div>
    );
}
