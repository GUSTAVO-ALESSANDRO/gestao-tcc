"use client";

import ListaEstrutura from "@/components/EstruturaAcademica/ListaEstrutura";
import { unidadesAcademicas } from "@/components/EstruturaAcademica/config";

export default function Page() {
    return <ListaEstrutura config={unidadesAcademicas} />;
}
