import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
	return (
		<nav className="navbar bg-body-tertiary border-bottom px-3">
			<div className="container-fluid">
				<Link href="/" className="navbar-brand mb-0 h1">
					Gestão de TCCs
				</Link>
				<div className="d-flex align-items-center flex-wrap gap-3">
					<Link href="/" className="nav-link">
						Início
					</Link>
					<Link href="/dashboard" className="nav-link">
						Dashboard
					</Link>
					<Link href="/tccs" className="nav-link">
						TCCs
					</Link>
					<Link href="/alunos" className="nav-link">
						Alunos
					</Link>
					<Link href="/professores" className="nav-link">
						Professores
					</Link>
					<Link href="/cursos" className="nav-link">
						Cursos
					</Link>
					<Link href="/departamentos" className="nav-link">
						Departamentos
					</Link>
					<Link href="/unidades-academicas" className="nav-link">
						Unidades Acadêmicas
					</Link>
					<ThemeToggle />
				</div>
			</div>
		</nav>
	);
}