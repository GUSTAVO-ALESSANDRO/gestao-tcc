import "bootstrap/dist/css/bootstrap.min.css";

export const metadata = {
  title: "Gestão de TCCs",
  description: "Front-end para Sistema de Gestão de TCCs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}