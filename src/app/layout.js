import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "@/components/Navbar/Navbar";

export const metadata = {
	title: "Gestão de TCCs",
	description: "Front-end para Sistema de Gestão de TCCs",
};

export default function RootLayout({ children }) {
	return (
		<html lang="pt-BR" data-bs-theme="light">
			<body>
				<Navbar />
				{children}
			</body>
		</html>
	);
}