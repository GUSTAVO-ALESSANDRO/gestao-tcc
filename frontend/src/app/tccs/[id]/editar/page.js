"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { fetchTccById, updateTcc } from "@/services/tccService";
import TccForm from "@/components/TccForm";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumb from "@/components/ui/Breadcrumb";
import styles from "@/components/TccPages.module.css";

// Renderiza o carregamento e o formulário de edição de um TCC existente por ID
function EditarTccContent({ id }) {
	const router = useRouter();

	const [initialData, setInitialData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [loadError, setLoadError] = useState(null);
	const [submitting, setSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState(null);

	// Carrega os dados atuais do TCC para preencher os campos na edição
	useEffect(() => {
		if (!id) return;
		let active = true;

		async function loadCurrentTcc() {
			const result = await fetchTccById(id);
			if (!active) return;

			if (result.error) {
				setLoadError(result.error);
			} else {
				setInitialData(result.data);
			}
			setLoading(false);
		}

		loadCurrentTcc();
		return () => {
			active = false;
		};
	}, [id]);

	// Envia alterações de campos e/ou novo arquivo PDF via FormData para a API
	async function handleUpdateTcc(payload, pdfFile) {
		if (!id || submitting) return;
		setSubmitting(true);
		setSubmitError(null);

		const result = await updateTcc(id, payload, pdfFile, "patch");
		if (result.error) {
			setSubmitError(result.error);
			setSubmitting(false);
			return;
		}

		router.push(`/tccs/${id}`);
		router.refresh();
	}

	return (
		<main className={`${styles.page} container py-4 py-md-5`}>
			<Breadcrumb items={[{ label: "TCCs", href: "/tccs" }, { label: `TCC #${id}`, href: `/tccs/${id}` }, { label: "Editar" }]} />
			<div className={styles.header}>
				<PageHeader title={`Editar TCC #${id}`} description="Altere os dados do trabalho ou substitua o arquivo PDF." />

				<Link href={`/tccs/${id}`} className="btn btn-outline-secondary">
					<i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
					Voltar ao Detalhe
				</Link>
			</div>

			{loading && (
				<div className={`${styles.statePanel} text-center`} role="status">
					<div className="spinner-border text-primary mx-auto mb-3" aria-hidden="true" />
					<p className="text-body-secondary mb-0">Carregando dados do TCC...</p>
				</div>
			)}

			{!loading && loadError && (
				<div className="alert alert-danger" role="alert">
					<i className="fa-solid fa-circle-exclamation me-2" aria-hidden="true" />
					{loadError}
				</div>
			)}

			{!loading && !loadError && initialData && (
				<TccForm
					initialData={initialData}
					onSubmit={handleUpdateTcc}
					submitting={submitting}
					submitError={submitError}
					submitLabel="Salvar Alterações"
					cancelHref={`/tccs/${id}`}
				/>
			)}
		</main>
	);
}

function EditarTccRoute() {
	const params = useParams();
	const id = params?.id;
	return <EditarTccContent key={id} id={id} />;
}

// Envolve a página de edição em Suspense para compatibilidade com o build do Next.js
export default function EditarTccPage() {
	return (
		<Suspense
			fallback={
				<main className="container py-4 py-md-5" role="status">
					<p className="text-body-secondary mb-0">Carregando...</p>
				</main>
			}
		>
			<EditarTccRoute />
		</Suspense>
	);
}
