"use client";

import ListaPessoas from "@/components/Pessoas/ListaPessoas";
import { professores } from "@/components/Pessoas/config";

export default function Page() {
    return <ListaPessoas config={professores} />;
}
