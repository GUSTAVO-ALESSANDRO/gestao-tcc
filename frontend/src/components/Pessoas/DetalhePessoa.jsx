"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "@/components/ui/ui.module.css";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import DetailCard from "@/components/ui/DetailCard";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";
import { getApiErrorMessage } from "@/lib/apiClient";
import { listarProfessores } from "@/services/professorService";
import { listarTccsRelacionados } from "@/services/tccRelacionadoService";
import { nomeRelacionado } from "./config";
import TccsRelacionados from "./TccsRelacionados";

export default function DetalhePessoa({ config }) {
    const { id } = useParams();
    const [estado, setEstado] = useState({ id: null, registro: null, relacionados: [], erro: "" });
    const [estadoTcc, setEstadoTcc] = useState({ id: null, tccs: [], professores: [], erro: "" });

    useEffect(() => {
        let ativo = true;
        Promise.all([config.consultar(id), config.listarRelacionados()])
            .then(([registro, relacionados]) => {
                if (!ativo) return;
                setEstado({ id, registro, relacionados, erro: "" });
                Promise.all([
                    listarTccsRelacionados(),
                    config.relacao === "curso" ? listarProfessores() : Promise.resolve([]),
                ]).then(([tccs, professores]) => {
                    if (ativo) setEstadoTcc({ id, tccs, professores, erro: "" });
                }).catch((erro) => {
                    if (ativo) setEstadoTcc({ id, tccs: [], professores: [], erro: getApiErrorMessage(erro) });
                });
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
                <Breadcrumb items={[{ label: config.titulo, href: config.rota }, { label: "Detalhes" }]} />
                {estado.id !== id ? <LoadingState /> : estado.erro ? (
                    <ErrorState message={estado.erro} />
                ) : registro && <>
                    <PageHeader title={registro.nome} eyebrow={config.singular} />
                    <DetailCard title="Informações acadêmicas" fields={[
                        ...(config.relacao === "curso" ? [{ label: "Matrícula", value: registro.matricula }] : []),
                        { label: config.rotuloRelacao, value: nomeRelacionado(registro, estado.relacionados, config) },
                        { label: `ID do ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
                        { label: "ID do registro", value: registro.id, secondary: true },
                    ]} />
                    <TccsRelacionados pessoa={registro} professor={config.relacao === "departamento"}
                        carregando={estadoTcc.id !== id} erro={estadoTcc.erro}
                        tccs={estadoTcc.tccs} professores={estadoTcc.professores} />
                </>}
                <Link href={config.rota} className={`btn ${styles.backButton}`}>
                    <i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />Voltar à listagem
                </Link>
            </div>
        </main>
    );
}
