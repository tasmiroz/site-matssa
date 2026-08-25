import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MATSSA Soluções",
  description: "Energia que economiza e valoriza",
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