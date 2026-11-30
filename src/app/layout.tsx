import type { Metadata, Viewport } from "next";
import "./globals.css";

const descricao =
  "Manutenção elétrica, energia solar, SPDA e eficiência energética em Teresina/PI. Soluções sustentáveis para condomínios, empresas e indústrias.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matssa.com.br"),
  title: {
    default: "MATSSA Soluções Sustentáveis | Energia que economiza e valoriza",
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
