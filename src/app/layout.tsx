import type { Metadata, Viewport } from "next";
import "./globals.css";

const descricao =
  "Engenharia elétrica em Teresina/PI com equipes próprias, sede própria e excelente pós-venda. Projetos, laudos, quadros elétricos, energia solar, SPDA e manutenção.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matssa.com.br"),
  title: {
    default: "MATSSA Soluções Sustentáveis | Engenharia elétrica em Teresina/PI",
    template: "%s | MATSSA Soluções Sustentáveis",
  },
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "MATSSA Soluções Sustentáveis",
    title: "MATSSA Soluções Sustentáveis",
    description: descricao,
  },
};

export const viewport: Viewport = {
  themeColor: "#4060a8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
