"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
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
        <main className="container py-4">
            <h1 className="mb-4">Detalhes de {config.singular.toLowerCase()}</h1>
            {estado.id !== id ? <p role="status">Carregando...</p> : estado.erro ? (
                <div className="alert alert-danger" role="alert">{estado.erro}</div>
            ) : registro && (
                <div className="card mb-4"><div className="card-body">
                    <dl className="row mb-0">
                        <dt className="col-sm-3">ID</dt><dd className="col-sm-9">{registro.id}</dd>
                        <dt className="col-sm-3">Nome</dt><dd className="col-sm-9">{registro.nome}</dd>
                        {config.relacao === "curso" && <>
                            <dt className="col-sm-3">Matrícula</dt><dd className="col-sm-9">{registro.matricula}</dd>
                        </>}
                        <dt className="col-sm-3">{config.rotuloRelacao}</dt>
                        <dd className="col-sm-9">{nomeRelacionado(registro, estado.relacionados, config)}</dd>
                        <dt className="col-sm-3">ID do {config.rotuloRelacao.toLowerCase()}</dt>
                        <dd className="col-sm-9">{registro[config.relacao]}</dd>
                    </dl>
                </div></div>
            )}
            <Link href={config.rota} className="btn btn-outline-secondary">
                <i className="fa-solid fa-arrow-left me-2" aria-hidden="true" />Voltar à listagem
            </Link>
        </main>
    );
}
