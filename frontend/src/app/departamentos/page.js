"use client";

import ListaEstrutura from "@/components/EstruturaAcademica/ListaEstrutura";
import { departamentos } from "@/components/EstruturaAcademica/config";

export default function Page() {
    return <ListaEstrutura config={departamentos} />;
}
