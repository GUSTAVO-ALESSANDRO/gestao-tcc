"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import { normalizarTexto } from "@/lib/normalizarTexto";
import SearchBar from "@/components/ui/SearchBar";
import FilterSelect from "@/components/ui/FilterSelect";
import Pagination from "@/components/ui/Pagination";
import { sortRows } from "@/components/ui/DataTable";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import styles from "@/components/ui/ui.module.css";
import TabelaEstrutura, { colunasEstrutura } from "./TabelaEstrutura";

export default function ListaEstrutura({ config }) {
    const [busca, setBusca] = useState("");
    const [termo, setTermo] = useState("");
    const [filtro, setFiltro] = useState("");
    const [ordenacao, setOrdenacao] = useState({ key: null, direction: "asc" });
    const [pagina, setPagina] = useState(1);
    const [porPagina, setPorPagina] = useState(10);
    const [estado, setEstado] = useState({ carregando: true, erro: "", registros: [], relacionados: [] });

    useEffect(() => {
        let ativo = true;
        Promise.all([config.listar(), config.listarRelacionados?.() ?? []])
            .then(([registros, relacionados]) => {
                if (ativo) setEstado({ carregando: false, erro: "", registros, relacionados });
            }).catch((erro) => {
                if (ativo) setEstado({ carregando: false, erro: getApiErrorMessage(erro), registros: [], relacionados: [] });
            });
        return () => { ativo = false; };
    }, [config]);

    function pesquisar(event) {
        event.preventDefault();
        setTermo(normalizarTexto(busca));
        setPagina(1);
    }

    function limpar() {
        setBusca("");
        setTermo("");
        setFiltro("");
        setPagina(1);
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

    // A API não oferece busca nesses endpoints, então o filtro é aplicado sobre a lista carregada.
    const registrosFiltrados = estado.registros.filter((registro) =>
        (!filtro || String(registro[config.relacao]) === filtro)
        && ["nome", ...config.campos.map((campo) => campo.key)]
            .some((key) => normalizarTexto(registro[key]).includes(termo)));
    const colunas = colunasEstrutura(config, estado.relacionados);
    const registrosOrdenados = sortRows(registrosFiltrados, colunas, ordenacao);
    const registrosVisiveis = porPagina === "all"
        ? registrosOrdenados
        : registrosOrdenados.slice((pagina - 1) * porPagina, pagina * porPagina);

    return (
        <main className={styles.page}>
            <div className="container py-4 py-md-5">
                <PageHeader title={config.titulo} description={`Consulte ${config.titulo.toLowerCase()} e acesse suas informações.`} />
                <section className={styles.panel} aria-label={`Consulta de ${config.titulo.toLowerCase()}`}>
                    <div className={styles.toolbar}>
                        <div className={styles.filters}>
                            <SearchBar value={busca} onChange={setBusca} onSubmit={pesquisar} label={`Buscar por ${config.busca.toLowerCase()}`} placeholder={config.busca} />
                            {config.relacao && <FilterSelect label={`Filtrar por ${config.rotuloRelacao.toLowerCase()}`} value={filtro}
                                onChange={alterarFiltro} options={estado.relacionados} />}
                            <button type="button" className={`btn ${styles.clearButton}`} onClick={limpar}
                                disabled={!busca && !filtro && !termo}>Limpar</button>
                        </div>
                        {!estado.carregando && !estado.erro && <p className={styles.count} role="status"><strong>{registrosFiltrados.length}</strong> {registrosFiltrados.length === 1 ? "resultado" : "resultados"}</p>}
                    </div>
                    {estado.carregando ? <LoadingState /> : estado.erro ? (
                        <ErrorState message={estado.erro} />
                    ) : <>
                        {registrosFiltrados.length === 0 ? <EmptyState message={`Nenhum resultado encontrado. Ajuste a busca${config.relacao ? " ou o filtro" : ""}.`} /> : (
                            <TabelaEstrutura registros={registrosVisiveis} colunas={colunas} ordenacao={ordenacao}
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
