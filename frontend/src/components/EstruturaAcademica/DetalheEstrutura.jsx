import DetalheRegistro from "@/components/DetalheRegistro";
import Link from "next/link";
import { nomeRelacionado } from "@/components/Pessoas/config";
import styles from "@/components/ui/ui.module.css";

export default function DetalheEstrutura({ config }) {
    const montarCampos = (registro, relacionados) => [
        ...config.campos.map((campo) => ({ label: campo.label, value: registro[campo.key] })),
        ...(config.relacao ? [
            { label: config.rotuloRelacao, value: config.relacao === "unidade_academica"
                && relacionados.some((item) => item.id === registro[config.relacao])
                ? <Link className={styles.entityLink} href={`/unidades-academicas/${registro[config.relacao]}`}>
                    {nomeRelacionado(registro, relacionados, config)}
                </Link>
                : nomeRelacionado(registro, relacionados, config) },
            { label: `ID da ${config.rotuloRelacao.toLowerCase()}`, value: registro[config.relacao], secondary: true },
        ] : []),
        { label: "ID do registro", value: registro.id, secondary: true },
    ];

    return <DetalheRegistro config={config} montarCampos={montarCampos} naoEncontrado={config.naoEncontrado} />;
}
