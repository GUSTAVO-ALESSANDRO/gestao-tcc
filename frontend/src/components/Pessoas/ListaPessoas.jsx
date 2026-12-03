"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import SearchBar from "@/components/ui/SearchBar";
import FilterSelect from "@/components/ui/FilterSelect";
import ExportButton from "@/components/ui/ExportButton";
import Pagination from "@/components/ui/Pagination";
import { sortRows } from "@/components/ui/DataTable";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import styles from "@/components/ui/ui.module.css";
import { exportCsv } from "@/lib/exportCsv";
import TabelaPessoas, { colunasPessoas } from "./TabelaPessoas";

export default function ListaPessoas({ config }) {
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState("");
    const [consulta, setConsulta] = useState({ termo: "" });
    const [ordenacao, setOrdenacao] = useState({ key: null, direction: "asc" });
    const [pagina, setPagina] = useState(1);
    const [porPagina, setPorPagina] = useState(10);
    const [estado, setEstado] = useState({ carregando: true, erro: "", registros: [], relacionados: [] });

    useEffect(() => {
        let ativo = true;
        // As relações são carregadas em lote, sem uma consulta por linha.
        Promise.all([
            consulta.termo ? config.buscar(consulta.termo) : config.listar(),
            config.listarRelacionados(),
        ]).then(([registros, relacionados]) => {
            if (ativo) setEstado({ carregando: false, erro: "", registros, relacionados });
        }).catch((erro) => {
            if (ativo) setEstado({ carregando: false, erro: getApiErrorMessage(erro), registros: [], relacionados: [] });
        });
        return () => { ativo = false; };
    }, [consulta, config]);

    function pesquisar(event) {
        event.preventDefault();
        setPagina(1);
        setEstado((anterior) => ({ ...anterior, carregando: true, erro: "" }));
        setConsulta({ termo: busca.trim() });
    }

    function limpar() {
        setBusca("");
        setFiltro("");
        setPagina(1);
        if (consulta.termo) {
            setEstado((anterior) => ({ ...anterior, carregando: true, erro: "" }));
            setConsulta({ termo: "" });
        }
    }

    function alterarFiltro(valor) {
        setFiltro(valor);
        setPagina(1);
    }

    function ordenar(key) {
        setOrdenacao((anterior) => ({
            key,
            direction: anterior.key === key && anterior.direction === "asc" ? "desc" : "asc",
        }));
        setPagina(1);
    }

    function alterarPorPagina(valor) {
        setPorPagina(valor);
        setPagina(1);
    }

    const registrosFiltrados = filtro
        ? estado.registros.filter((registro) => String(registro[config.relacao]) === filtro)
        : estado.registros;
    const colunas = colunasPessoas(config, estado.relacionados);
    const registrosOrdenados = sortRows(registrosFiltrados, colunas, ordenacao);
    const registrosVisiveis = porPagina === "all"
        ? registrosOrdenados
        : registrosOrdenados.slice((pagina - 1) * porPagina, pagina * porPagina);

    function exportar() {
        const columns = colunas.filter((column) => column.key !== "acoes").map((column) => ({
            header: column.label,
            value: (registro) => column.sortValue ? column.sortValue(registro) : registro[column.key],
        }));
        exportCsv({ filename: `${config.rota.slice(1)}.csv`, columns, rows: registrosOrdenados });
    }

    return (
        <main className={styles.page}>
            <div className="container py-4 py-md-5">
                <PageHeader title={config.titulo} description={`Consulte ${config.titulo.toLowerCase()} e acesse suas informações acadêmicas.`} />
                <section className={styles.panel} aria-label={`Consulta de ${config.titulo.toLowerCase()}`}>
                    <div className={styles.toolbar}>
                        <div className={styles.filters}>
                            <SearchBar value={busca} onChange={setBusca} onSubmit={pesquisar} label={`Buscar por ${config.busca.toLowerCase()}`} placeholder={config.busca} />
                            <FilterSelect label={`Filtrar por ${config.rotuloRelacao.toLowerCase()}`} value={filtro}
                                onChange={alterarFiltro} options={estado.relacionados} />
                            <button type="button" className={`btn ${styles.clearButton}`} onClick={limpar}
                                disabled={!busca && !filtro && !consulta.termo}>Limpar</button>
                            <ExportButton onClick={exportar}
                                disabled={estado.carregando || Boolean(estado.erro) || registrosOrdenados.length === 0} />
                        </div>
                        {!estado.carregando && !estado.erro && <p className={styles.count} role="status"><strong>{registrosFiltrados.length}</strong> {registrosFiltrados.length === 1 ? "resultado" : "resultados"}</p>}
                    </div>
                    {estado.carregando ? <LoadingState /> : estado.erro ? (
                        <ErrorState message={estado.erro} />
                    ) : <>
                        {registrosFiltrados.length === 0 ? <EmptyState message="Nenhum resultado encontrado. Ajuste a busca ou o filtro." /> : (
                            <TabelaPessoas registros={registrosVisiveis} colunas={colunas} ordenacao={ordenacao}
                                onOrdenar={ordenar} config={config} />
                        )}
                        <Pagination total={registrosFiltrados.length} page={pagina} pageSize={porPagina}
                            onPageChange={setPagina} onPageSizeChange={alterarPorPagina}
                            itemLabel={config.titulo.toLowerCase()} />
                    </>}
                </section>
            </div>
        </main>
    );
}
