import DataTable from "@/components/ui/DataTable";
import Link from "next/link";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import StatusBadge from "@/components/ui/StatusBadge";
import styles from "./TccsRelacionados.module.css";
import ui from "@/components/ui/ui.module.css";

export default function TccsRelacionados({ pessoa, professor, carregando, erro, tccs, professores }) {
    const id = Number(pessoa.id);
    const vinculados = professor
        ? tccs.filter((tcc) => Number(tcc.orientador) === id || Number(tcc.coorientador) === id)
        : tccs.filter((tcc) => Number(tcc.aluno) === id);
    const orientacoes = professor ? vinculados.filter((tcc) => Number(tcc.orientador) === id).length : 0;
    const coorientacoes = professor ? vinculados.filter((tcc) => Number(tcc.coorientador) === id).length : 0;
    const nomes = new Map(professores.map((item) => [item.id, item.nome]));
    const columns = [
        { key: "titulo", label: "Título", render: (tcc) => <Link className={ui.entityLink} href={`/tccs/${tcc.id}`}>{tcc.titulo}</Link> },
        { key: "tipo", label: "Tipo", render: (tcc) => tcc.tipo_display || tcc.tipo },
        { key: "status", label: "Status", render: (tcc) => <StatusBadge status={tcc.status} label={tcc.status_display} /> },
        professor
            ? { key: "papel", label: "Papel", render: (tcc) => [
                Number(tcc.orientador) === id && "Orientador",
                Number(tcc.coorientador) === id && "Coorientador",
            ].filter(Boolean).join(" e ") }
            : { key: "orientador", label: "Orientador", render: (tcc) => nomes.get(tcc.orientador) || `ID ${tcc.orientador}` },
    ];

    return <section className={styles.section} aria-labelledby="tccs-relacionados">
        <h2 id="tccs-relacionados">{professor ? "TCCs orientados e coorientados" : "TCCs do aluno"}</h2>
        {carregando ? <LoadingState message="Carregando TCCs..." /> : erro ? <ErrorState message={erro} /> : <>
            {professor && <div className={styles.indicators} aria-label="Indicadores de orientação">
                <div><span>Orientações</span><strong>{orientacoes}</strong></div>
                <div><span>Coorientações</span><strong>{coorientacoes}</strong></div>
                <div><span>Trabalhos distintos</span><strong>{vinculados.length}</strong></div>
            </div>}
            {vinculados.length === 0
                ? <EmptyState message="Nenhum TCC vinculado a este registro." />
                : <DataTable columns={columns} rows={vinculados} getRowKey={(tcc) => tcc.id}
                    caption={`TCCs vinculados a ${pessoa.nome}`} />}
        </>}
    </section>;
}
