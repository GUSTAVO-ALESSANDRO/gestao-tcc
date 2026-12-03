"use client";

import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";

// Define a estrutura HTML raiz compartilhada por todas as rotas da aplicação
export default function RootLayout({ children }) {
	// Carrega o bundle JS do Bootstrap apenas no navegador para evitar erro de SSR
	useEffect(() => {
		import("bootstrap/dist/js/bootstrap.bundle.min.js").catch((error) => {
			console.error("Não foi possível carregar o JavaScript do Bootstrap:", error);
		});
	}, []);

	return (
		<html lang="pt-BR" data-bs-theme="light" data-scroll-behavior="smooth">
			<head>
				<title>Gestão de TCCs</title>
				<meta name="description" content="Sistema de Gestão de Trabalhos de Conclusão de Curso" />
			</head>
			<body className="bg-body text-body min-vh-100 d-flex flex-column">
				<Navbar />
				<div className="flex-grow-1">{children}</div>
			</body>
		</html>
	);
}
