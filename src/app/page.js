import Link from "next/link";

const QUICK_LINKS = [
	{
		href: "/dashboard",
		title: "Dashboard de Estatísticas",
		description: "Acompanhe o total de TCCs, distribuição por status e volume por orientador.",
		icon: "fa-chart-pie",
		badge: "Estatísticas",
	},
	{
		href: "/tccs",
		title: "Gerenciamento de TCCs",
		description: "Liste, busque, cadastre novos trabalhos, envie arquivos PDF e altere status.",
		icon: "fa-file-pdf",
		badge: "Principal",
	},
	{
		href: "/alunos",
		title: "Alunos",
		description: "Consulte os alunos cadastrados e visualize detalhes individuais por ID.",
		icon: "fa-user-graduate",
		badge: "Cadastro",
	},
	{
		href: "/professores",
		title: "Professores",
		description: "Visualize os docentes e orientadores disponíveis na plataforma.",
		icon: "fa-chalkboard-user",
		badge: "Cadastro",
	},
	{
		href: "/cursos",
		title: "Cursos",
		description: "Explore os cursos vinculados aos trabalhos acadêmicos.",
		icon: "fa-graduation-cap",
		badge: "Estrutura",
	},
	{
		href: "/departamentos",
		title: "Departamentos e Unidades",
		description: "Navegue pelos departamentos e unidades acadêmicas da instituição.",
		icon: "fa-building-columns",
		badge: "Estrutura",
	},
];

// Renderiza a página inicial com apresentação e cartões de acesso rápido
export default function HomePage() {
	return (
		<main className="container py-4 py-md-5">
			<section className="p-4 p-md-5 rounded-3 bg-body-tertiary border mb-4">
				<div className="row align-items-center g-4">
					<div className="col-lg-8">
						<span className="badge text-bg-primary mb-2">
							<i className="fa-solid fa-code me-1" />
							GAC116 • Front-end Next.js + DRF
						</span>
						<h1 className="display-6 fw-bold mb-2">Sistema de Gestão de TCCs</h1>
						<p className="text-body-secondary mb-0">
							Interface web integrada à API REST em Django REST Framework para consulta de entidades acadêmicas,
							controle de status, upload de PDFs e visualização estatística de Trabalhos de Conclusão de Curso.
						</p>
					</div>
					<div className="col-lg-4 d-flex flex-column flex-sm-row flex-lg-column gap-2 justify-content-lg-end">
						<Link href="/dashboard" className="btn btn-primary btn-lg">
							<i className="fa-solid fa-chart-pie me-2" />
							Abrir Dashboard
						</Link>
						<Link href="/tccs" className="btn btn-outline-secondary btn-lg">
							<i className="fa-solid fa-folder-open me-2" />
							Ver TCCs
						</Link>
					</div>
				</div>
			</section>

			<section aria-label="Acesso rápido aos módulos">
				<div className="d-flex align-items-center justify-content-between mb-3">
					<h2 className="h5 fw-bold mb-0">Módulos do Sistema</h2>
					<span className="text-body-secondary small">Acesso direto às rotas</span>
				</div>

				<div className="row g-3 g-md-4">
					{QUICK_LINKS.map((card) => (
						<div className="col-12 col-md-6 col-lg-4" key={card.href}>
							<div className="card h-100 bg-body-tertiary border shadow-sm">
								<div className="card-body d-flex flex-column">
									<div className="d-flex align-items-center justify-content-between mb-3">
										<span className="d-inline-flex align-items-center justify-content-center rounded bg-primary bg-opacity-10 text-primary" style={{ width: "42px", height: "42px" }}>
											<i className={`fa-solid ${card.icon} fa-lg`} />
										</span>
										<span className="badge text-bg-secondary">{card.badge}</span>
									</div>
									<h3 className="h6 fw-bold">{card.title}</h3>
									<p className="text-body-secondary small flex-grow-1 mb-3">{card.description}</p>
									{/* Padroniza cor e hover de todos os botões de acesso rápido */}
									<Link href={card.href} className="btn btn-sm btn-outline-primary w-100">
										Acessar <i className="fa-solid fa-arrow-right ms-1" />
									</Link>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</main>
	);
}