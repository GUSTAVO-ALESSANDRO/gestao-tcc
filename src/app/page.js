import Navbar from "@/components/Navbar";

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main className="container py-4">
                <h1>Sistema de Gestão de TCCs</h1>
                <p>Tela inicial básica do projeto.</p>
            </main>
        </>
    );
}