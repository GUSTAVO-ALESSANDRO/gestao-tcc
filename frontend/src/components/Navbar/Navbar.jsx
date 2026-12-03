"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "../ThemeToggle";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
	{ href: "/", label: "Início", icon: "fa-house" },
	{ href: "/dashboard", label: "Dashboard", icon: "fa-chart-pie" },
	{ href: "/tccs", label: "TCCs", icon: "fa-file-lines" },
	{ href: "/alunos", label: "Alunos", icon: "fa-user-graduate" },
	{ href: "/professores", label: "Professores", icon: "fa-chalkboard-user" },
	{ href: "/cursos", label: "Cursos", icon: "fa-graduation-cap" },
	{ href: "/departamentos", label: "Departamentos", icon: "fa-building" },
	{ href: "/unidades-academicas", label: "Unidades", icon: "fa-university" },
];

// Renderiza a barra de navegação principal responsiva com destaque da rota atual
export default function Navbar() {
	return (
		<Suspense fallback={<NavbarView pathname="" />}>
			<NavbarWithPathname />
		</Suspense>
	);
}

function NavbarWithPathname() {
	const pathname = usePathname();
	return <NavbarView pathname={pathname} />;
}

function NavbarView({ pathname }) {
	return (
		<nav className={`navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top py-2 ${styles.navbar}`}>
			<div className="container-fluid px-3 px-lg-4">
				<Link href="/" className={`navbar-brand d-flex align-items-center gap-2 fw-bold mb-0 ${styles.brand}`}>
					<span className="d-inline-flex align-items-center justify-content-center rounded bg-primary text-white" style={{ width: "34px", height: "34px" }}>
						<i className="fa-solid fa-layer-group fa-sm" />
					</span>
					<span>Gestão de TCCs</span>
				</Link>

				{/* Botão colapsável para telas menores */}
				<button
					className="navbar-toggler"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#mainNavbarContent"
					aria-controls="mainNavbarContent"
					aria-expanded="false"
					aria-label="Alternar navegação"
				>
					<span className="navbar-toggler-icon" />
				</button>

				<div className="collapse navbar-collapse justify-content-end" id="mainNavbarContent">
					<ul className="navbar-nav align-items-lg-center gap-1 gap-lg-1 my-2 my-lg-0 me-lg-3">
						{NAV_ITEMS.map((item) => {
							// Na raiz "/" exige igualdade exata; em subrotas aceita prefixo com barra para manter o destaque
							const isActive =
								item.href === "/"
									? pathname === "/"
									: pathname === item.href || pathname.startsWith(`${item.href}/`);

							return (
								<li className="nav-item" key={item.href}>
									<Link
										href={item.href}
										className={`nav-link d-flex align-items-center gap-2 ${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
										aria-current={isActive ? "page" : undefined}
									>
										<i className={`fa-solid ${item.icon} fa-xs`} />
										<span>{item.label}</span>
									</Link>
								</li>
							);
						})}
					</ul>

					<div className="d-flex align-items-center pt-2 pt-lg-0 border-top border-lg-0">
						<ThemeToggle />
					</div>
				</div>
			</div>
		</nav>
	);
}
