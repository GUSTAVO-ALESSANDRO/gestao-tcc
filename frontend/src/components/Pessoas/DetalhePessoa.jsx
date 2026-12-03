import DetalheRegistro from "@/components/DetalheRegistro";
import { nomeRelacionado } from "./config";

export default function DetalhePessoa({ config }) {
    const montarCampos = (registro, relacionados) => [
        ...(config.relacao === "curso" ? [{ label: "Matrícula", value: registro.matricula }] : []),
        { label: config.rotuloRelacao, value: nomeRelacionado(registro, relacionados, config) },
        { label: `ID do ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
        { label: "ID do registro", value: registro.id, secondary: true },
    ];

    return <DetalheRegistro config={config} montarCampos={montarCampos} naoEncontrado={`${config.singular} não encontrado.`} />;
}
