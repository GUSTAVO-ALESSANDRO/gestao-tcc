"use client";

import { useEffect, useState } from "react";
import DetalheRegistro from "@/components/DetalheRegistro";
import { getApiErrorMessage } from "@/lib/apiClient";
import { listarProfessores } from "@/services/professorService";
import { listarTccsRelacionados } from "@/services/tccRelacionadoService";
import { nomeRelacionado } from "./config";
import TccsRelacionados from "./TccsRelacionados";

function TccsDaPessoa({ pessoa, professor }) {
    const [estado, setEstado] = useState({ tccs: [], professores: [], erro: "", carregando: true });

    useEffect(() => {
        let ativo = true;
        Promise.all([listarTccsRelacionados(), professor ? Promise.resolve([]) : listarProfessores()])
            .then(([tccs, professores]) => {
                if (ativo) setEstado({ tccs, professores, erro: "", carregando: false });
            }).catch((erro) => {
                if (ativo) setEstado({ tccs: [], professores: [], erro: getApiErrorMessage(erro), carregando: false });
            });
        return () => { ativo = false; };
    }, [professor, pessoa.id]);

    return <TccsRelacionados pessoa={pessoa} professor={professor} {...estado} />;
}

export default function DetalhePessoa({ config }) {
    const montarCampos = (registro, relacionados) => [
        ...(config.relacao === "curso" ? [{ label: "Matrícula", value: registro.matricula }] : []),
        { label: config.rotuloRelacao, value: nomeRelacionado(registro, relacionados, config) },
        { label: `ID do ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
        { label: "ID do registro", value: registro.id, secondary: true },
    ];

    return <DetalheRegistro config={config} montarCampos={montarCampos}
        naoEncontrado={`${config.singular} não encontrado.`}
        renderAdditional={(registro) => <TccsDaPessoa pessoa={registro} professor={config.relacao === "departamento"} />} />;
}
