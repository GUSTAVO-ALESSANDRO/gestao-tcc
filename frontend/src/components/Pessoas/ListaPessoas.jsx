"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import SearchBar from "@/components/ui/SearchBar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import styles from "@/components/ui/ui.module.css";
import TabelaPessoas from "./TabelaPessoas";

export default function ListaPessoas({ config }) {
    const [busca, setBusca] = useState("");
    const [filtro, setFiltro] = useState("");
    const [consulta, setConsulta] = useState({ termo: "" });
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
        setEstado((anterior) => ({ ...anterior, carregando: true, erro: "" }));
        setConsulta({ termo: busca.trim() });
    }

    function limpar() {
        setBusca("");
        setFiltro("");
        if (consulta.termo) {
            setEstado((anterior) => ({ ...anterior, carregando: true, erro: "" }));
            setConsulta({ termo: "" });
        }
    }

    const registrosFiltrados = filtro
        ? estado.registros.filter((registro) => String(registro[config.relacao]) === filtro)
        : estado.registros;

    return (
        <main className={styles.page}>
            <div className="container py-4 py-md-5">
                <PageHeader title={config.titulo} description={`Consulte ${config.titulo.toLowerCase()} e acesse suas informações acadêmicas.`} />
                <section className={styles.panel} aria-label={`Consulta de ${config.titulo.toLowerCase()}`}>
                    <div className={styles.toolbar}>
                        <div className={styles.filters}>
                            <SearchBar value={busca} onChange={setBusca} onSubmit={pesquisar} label={`Buscar por ${config.busca.toLowerCase()}`} placeholder={config.busca} />
                            <FilterSelect label={`Filtrar por ${config.rotuloRelacao.toLowerCase()}`} value={filtro}
                                onChange={setFiltro} options={estado.relacionados} />
                            <button type="button" className={`btn ${styles.clearButton}`} onClick={limpar}
                                disabled={!busca && !filtro && !consulta.termo}>Limpar</button>
                        </div>
                        {!estado.carregando && !estado.erro && <p className={styles.count} role="status"><strong>{registrosFiltrados.length}</strong> {registrosFiltrados.length === 1 ? "resultado" : "resultados"}</p>}
                    </div>
                    {estado.carregando ? <LoadingState /> : estado.erro ? (
                        <ErrorState message={estado.erro} />
                    ) : registrosFiltrados.length === 0 ? <EmptyState message="Nenhum resultado encontrado. Ajuste a busca ou o filtro." /> : (
                        <TabelaPessoas registros={registrosFiltrados} relacionados={estado.relacionados} config={config} />
                    )}
                </section>
            </div>
        </main>
    );
}
