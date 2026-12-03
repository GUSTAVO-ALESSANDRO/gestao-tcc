"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiClient";
import Busca from "./Busca";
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
        <main className="container py-4">
            <h1 className="mb-4">{config.titulo}</h1>
            <Busca valor={busca} onChange={setBusca} onSubmit={pesquisar} rotulo={config.busca} />
            {estado.carregando ? <p role="status">Carregando...</p> : estado.erro ? (
                <div className="alert alert-danger" role="alert">{estado.erro}</div>
            ) : <>
                <p role="status">Quantidade de resultados: {estado.registros.length}</p>
                {estado.registros.length === 0 ? <div className="alert alert-info">Nenhum resultado encontrado.</div> : (
                    <TabelaPessoas registros={estado.registros} relacionados={estado.relacionados} config={config} />
                )}
            </>}
        </main>
    );
}
