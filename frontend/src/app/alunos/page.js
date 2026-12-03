"use client";

import ListaPessoas from "@/components/Pessoas/ListaPessoas";
import { alunos } from "@/components/Pessoas/config";

export default function Page() {
    return <ListaPessoas config={alunos} />;
}
