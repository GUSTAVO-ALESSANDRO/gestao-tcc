import Link from "next/link";
import DataTable from "@/components/ui/DataTable";
import styles from "@/components/ui/ui.module.css";
import { nomeRelacionado } from "./config";

export default function TabelaPessoas({ registros, relacionados, config }) {
    const columns = [
        { key: "nome", label: "Nome" },
        ...(config.relacao === "curso" ? [{ key: "matricula", label: "Matrícula" }] : []),
        { key: "relacao", label: config.rotuloRelacao, render: (registro) => nomeRelacionado(registro, relacionados, config) },
        { key: "acoes", label: "Ações", render: (registro) => <Link className={`btn btn-sm ${styles.detailButton}`}
            href={`${config.rota}/${registro.id}`} aria-label={`Ver detalhes de ${registro.nome}`}>Detalhes</Link> },
    ];
    return <DataTable columns={columns} rows={registros} getRowKey={(registro) => registro.id}
        caption={`Resultados de ${config.titulo.toLowerCase()}`} />;
}
