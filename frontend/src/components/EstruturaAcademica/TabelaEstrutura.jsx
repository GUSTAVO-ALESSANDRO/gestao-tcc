import Link from "next/link";
import DataTable from "@/components/ui/DataTable";
import styles from "@/components/ui/ui.module.css";
import { nomeRelacionado } from "@/components/Pessoas/config";

export function colunasEstrutura(config, relacionados) {
    return [
        { key: "nome", label: "Nome", sortable: true },
        ...config.campos.map((campo) => ({ ...campo, sortable: true })),
        ...(config.relacao ? [{ key: "relacao", label: config.rotuloRelacao, sortable: true,
            sortValue: (registro) => nomeRelacionado(registro, relacionados, config),
            render: (registro) => nomeRelacionado(registro, relacionados, config) }] : []),
        { key: "acoes", label: "Ações", render: (registro) => <Link className={`btn btn-sm ${styles.detailButton}`}
            href={`${config.rota}/${registro.id}`} aria-label={`Ver detalhes de ${registro.nome}`}>Detalhes</Link> },
    ];
}

export default function TabelaEstrutura({ registros, colunas, ordenacao, onOrdenar, config }) {
    return <DataTable columns={colunas} rows={registros} getRowKey={(registro) => registro.id}
        caption={`Resultados de ${config.titulo.toLowerCase()}`} sorting={ordenacao} onSort={onOrdenar} />;
}
