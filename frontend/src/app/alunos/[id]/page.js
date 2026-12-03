"use client";

import { Suspense } from "react";
import DetalhePessoa from "@/components/Pessoas/DetalhePessoa";
import { alunos } from "@/components/Pessoas/config";

export default function Page() {
    return (
        <Suspense fallback={<p className="container py-4" role="status">Carregando...</p>}>
            <DetalhePessoa config={alunos} />
        </Suspense>
    );
}
