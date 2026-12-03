"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import SearchBar from "@/components/ui/SearchBar";
import PageHeader from "@/components/ui/PageHeader";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import styles from "@/components/ui/ui.module.css";
import TabelaPessoas from "./TabelaPessoas";

export default function ListaPessoas({ config }) {
    const [busca, setBusca] = useState("");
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

    return (
        <main className={styles.page}>
            <div className="container py-4 py-md-5">
                <PageHeader title={config.titulo} description={`Consulte ${config.titulo.toLowerCase()} e acesse suas informações acadêmicas.`} />
                <section className={styles.panel} aria-label={`Consulta de ${config.titulo.toLowerCase()}`}>
                    <div className={styles.toolbar}>
                        <SearchBar value={busca} onChange={setBusca} onSubmit={pesquisar} label={`Buscar por ${config.busca.toLowerCase()}`} placeholder={config.busca} />
                        {!estado.carregando && !estado.erro && <p className={styles.count} role="status"><strong>{estado.registros.length}</strong> {estado.registros.length === 1 ? "resultado" : "resultados"}</p>}
                    </div>
                    {estado.carregando ? <LoadingState /> : estado.erro ? (
                        <ErrorState message={estado.erro} />
                    ) : estado.registros.length === 0 ? <EmptyState message="Nenhum resultado encontrado. Tente outra busca." /> : (
                        <TabelaPessoas registros={estado.registros} relacionados={estado.relacionados} config={config} />
                    )}
                </section>
            </div>
        </main>
    );
}
