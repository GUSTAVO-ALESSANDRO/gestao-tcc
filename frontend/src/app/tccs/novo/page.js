"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createTcc } from "@/services/tccService";
import TccForm from "@/components/TccForm";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import styles from "@/components/TccPages.module.css";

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
		<main className={`${styles.page} container py-4 py-md-5`}>
			<Breadcrumb items={[{ label: "TCCs", href: "/tccs" }, { label: "Novo TCC" }]} />
			<div className={styles.header}>
				<PageHeader title="Novo TCC" description="Cadastre um trabalho e anexe o arquivo PDF." />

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
