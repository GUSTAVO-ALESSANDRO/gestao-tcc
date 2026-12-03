"use client";

import { Suspense } from "react";
import DetalheEstrutura from "@/components/EstruturaAcademica/DetalheEstrutura";
import { unidadesAcademicas } from "@/components/EstruturaAcademica/config";

export default function Page() {
    return (
        <Suspense fallback={<p className="container py-4" role="status">Carregando...</p>}>
            <DetalheEstrutura config={unidadesAcademicas} />
        </Suspense>
    );
}
