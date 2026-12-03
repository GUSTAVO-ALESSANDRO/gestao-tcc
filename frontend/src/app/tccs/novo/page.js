"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createTcc } from "@/services/tccService";
import TccForm from "@/components/TccForm";

// Renderiza a página de cadastro de um novo TCC em /tccs/novo
export default function NovoTccPage() {
	const router = useRouter();
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState(null);

	// Envia o TCC via FormData e redireciona para o detalhe criado ou para /tccs
	const handleCreateTcc = async (payload, pdfFile) => {
		setSubmitting(true);
		setError(null);

		const result = await createTcc(payload, pdfFile);
		if (result.error) {
			setError(result.error);
			setSubmitting(false);
			return;
		}

		// Redireciona para o detalhe por ID se o backend retornar o id criado; caso contrário vai para /tccs
		const createdId = result.data?.id;
		const destination = createdId ? `/tccs/${createdId}` : "/tccs";
		router.push(destination);
		router.refresh();
	};

	return (
		<main className="container py-4 py-md-5">
			<div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
				<div>
					<h1 className="h2 fw-bold mb-1">Novo TCC</h1>
					<p className="text-body-secondary mb-0">
						Cadastre um trabalho de conclusão de curso com upload de arquivo PDF
					</p>
				</div>

				<Link href="/tccs" className="btn btn-outline-secondary">
					<i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
					Voltar para TCCs
				</Link>
			</div>

			<TccForm
				onSubmit={handleCreateTcc}
				submitting={submitting}
				submitError={error}
				cancelHref="/tccs"
			/>
		</main>
	);
}