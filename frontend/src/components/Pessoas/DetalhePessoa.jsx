"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./Pessoas.module.css";
import { getApiErrorMessage } from "@/lib/apiClient";
import { nomeRelacionado } from "./config";

export default function DetalhePessoa({ config }) {
    const { id } = useParams();
    const [estado, setEstado] = useState({ id: null, registro: null, relacionados: [], erro: "" });

    useEffect(() => {
        let ativo = true;
        Promise.all([config.consultar(id), config.listarRelacionados()])
            .then(([registro, relacionados]) => {
                if (ativo) setEstado({ id, registro, relacionados, erro: "" });
            }).catch((erro) => {
                if (ativo) setEstado({ id, registro: null, relacionados: [], erro:
                    erro.response?.status === 404 ? `${config.singular} não encontrado.` : getApiErrorMessage(erro) });
            });
        return () => { ativo = false; };
    }, [id, config]);

    const registro = estado.registro;
    return (
        <main className={styles.page}>
            <div className="container py-4 py-md-5">
                <nav aria-label="Navegação estrutural" className={styles.breadcrumb}>
                    <Link href={config.rota}>{config.titulo}</Link><span aria-hidden="true">/</span><span aria-current="page">Detalhes</span>
                </nav>
                {estado.id !== id ? <div className={styles.state} role="status"><span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />Carregando dados...</div> : estado.erro ? (
                    <div className={`${styles.state} ${styles.error}`} role="alert">{estado.erro}</div>
                ) : registro && <>
                    <header className={styles.heading}>
                        <p className={styles.eyebrow}>{config.singular}</p>
                        <h1>{registro.nome}</h1>
                        <p>Informações acadêmicas e identificação.</p>
                    </header>
                    <section className={`${styles.panel} ${styles.details}`} aria-labelledby="dados-academicos">
                        <div className={styles.sectionIntro}>
                            <h2 id="dados-academicos">Informações acadêmicas</h2>
                            <p>Dados vinculados ao registro.</p>
                        </div>
                        <dl className={styles.fields}>
                            {config.relacao === "curso" && <div><dt>Matrícula</dt><dd>{registro.matricula}</dd></div>}
                            <div><dt>{config.rotuloRelacao}</dt><dd>{nomeRelacionado(registro, estado.relacionados, config)}</dd></div>
                            <div className={styles.secondary}><dt>ID do {config.rotuloRelacao.toLowerCase()}</dt><dd>{registro[config.relacao]}</dd></div>
                            <div className={styles.secondary}><dt>ID do registro</dt><dd>{registro.id}</dd></div>
                        </dl>
                    </section>
                </>}
                <Link href={config.rota} className={`btn ${styles.backButton}`}>
                    <i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />Voltar à listagem
                </Link>
            </div>
        </main>
    );
}
