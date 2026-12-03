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
import { nomeRelacionado } from "@/components/Pessoas/config";

export default function DetalheEstrutura({ config }) {
    const { id } = useParams();
    const [estado, setEstado] = useState({ id: null, registro: null, relacionados: [], erro: "" });

    useEffect(() => {
        let ativo = true;
        Promise.all([config.consultar(id), config.listarRelacionados?.() ?? []])
            .then(([registro, relacionados]) => {
                if (ativo) setEstado({ id, registro, relacionados, erro: "" });
            }).catch((erro) => {
                if (ativo) setEstado({ id, registro: null, relacionados: [], erro:
                    erro.response?.status === 404 ? config.naoEncontrado : getApiErrorMessage(erro) });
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
                        ...config.campos.map((campo) => ({ label: campo.label, value: registro[campo.key] })),
                        ...(config.relacao ? [
                            { label: config.rotuloRelacao, value: nomeRelacionado(registro, estado.relacionados, config) },
                            { label: `ID da ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
                        ] : []),
                        { label: "ID do registro", value: registro.id, secondary: true },
                    ]} />
                </>}
                <Link href={config.rota} className={`btn ${styles.backButton}`}>
                    <i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />Voltar à listagem
                </Link>
            </div>
        </main>
    );
}
