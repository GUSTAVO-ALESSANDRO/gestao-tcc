import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ParticleBackground from "@/components/ParticleBackground";
import styles from "./page.module.css";

const links = [
    { href: "/dashboard", title: "Dashboard", description: "Acompanhe os indicadores dos trabalhos." },
    { href: "/tccs", title: "TCCs", description: "Acesse os trabalhos de conclusão de curso." },
    { href: "/alunos", title: "Alunos", description: "Consulte alunos e seus cursos." },
    { href: "/professores", title: "Professores", description: "Consulte professores e seus departamentos." },
    { href: "/cursos", title: "Cursos", description: "Acesse os cursos da instituição." },
    { href: "/departamentos", title: "Departamentos", description: "Acesse os departamentos acadêmicos." },
];

export default function HomePage() {
    return <main className={styles.home}>
        <ParticleBackground />
        <div className={`container py-4 py-md-5 ${styles.content}`}>
        <PageHeader title="Sistema de Gestão de TCCs" description="Consulte informações acadêmicas e acompanhe os trabalhos de conclusão de curso." />
        <div className={styles.actions}>
            <Link href="/dashboard" className="btn btn-primary">Abrir dashboard</Link>
            <Link href="/tccs" className="btn btn-outline-primary">Ver TCCs</Link>
        </div>
        <section aria-labelledby="modulos" className={styles.section}>
            <h2 id="modulos">Acesso aos módulos</h2>
            <div className={styles.grid}>{links.map((item) => <Link href={item.href} className={styles.link} key={item.href}>
                <span><strong>{item.title}</strong><span className={styles.description}>{item.description}</span></span>
                <span className={styles.arrow} aria-hidden="true">→</span>
            </Link>)}</div>
        </section>
        </div>
    </main>;
}
