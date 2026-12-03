"use client";

import ListaEstrutura from "@/components/EstruturaAcademica/ListaEstrutura";
import { cursos } from "@/components/EstruturaAcademica/config";

export default function Page() {
    return <ListaEstrutura config={cursos} />;
}
