import DetalheRegistro from "@/components/DetalheRegistro";
import { nomeRelacionado } from "@/components/Pessoas/config";

export default function DetalheEstrutura({ config }) {
    const montarCampos = (registro, relacionados) => [
        ...config.campos.map((campo) => ({ label: campo.label, value: registro[campo.key] })),
        ...(config.relacao ? [
            { label: config.rotuloRelacao, value: nomeRelacionado(registro, relacionados, config) },
            { label: `ID da ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
        ] : []),
        { label: "ID do registro", value: registro.id, secondary: true },
    ];

    return <DetalheRegistro config={config} montarCampos={montarCampos} naoEncontrado={config.naoEncontrado} />;
}
