"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import Busca from "./Busca";
import styles from "./Pessoas.module.css";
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
                <header className={styles.heading}>
                    <p className={styles.eyebrow}>Comunidade acadêmica</p>
                    <h1>{config.titulo}</h1>
                    <p>Consulte {config.titulo.toLowerCase()} e acesse suas informações acadêmicas.</p>
                </header>
                <section className={styles.panel} aria-label={`Consulta de ${config.titulo.toLowerCase()}`}>
                    <div className={styles.toolbar}>
                        <Busca valor={busca} onChange={setBusca} onSubmit={pesquisar} rotulo={config.busca} />
                        {!estado.carregando && !estado.erro && <p className={styles.count} role="status"><strong>{estado.registros.length}</strong> {estado.registros.length === 1 ? "resultado" : "resultados"}</p>}
                    </div>
                    {estado.carregando ? <div className={styles.state} role="status"><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Carregando dados...</div> : estado.erro ? (
                        <div className={`${styles.state} ${styles.error}`} role="alert">{estado.erro}</div>
                    ) : estado.registros.length === 0 ? <div className={styles.state}>Nenhum resultado encontrado. Tente outra busca.</div> : (
                        <TabelaPessoas registros={estado.registros} relacionados={estado.relacionados} config={config} />
                    )}
                </section>
            </div>
        </main>
    );
}
