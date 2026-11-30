"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#inicio", label: "Início" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#diferenciais", label: "Diferenciais" },
  { href: "/#contato", label: "Contato" },
];

export default function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" onClick={fechar} className="flex items-center" aria-label="MATSSA Soluções Sustentáveis - página inicial">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-matssa.webp" alt="MATSSA Soluções Sustentáveis" width={160} height={64} className="h-12 w-auto" />
          </Link>

          <div className="hidden lg:flex items-center space-x-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-gray-600 hover:text-matssa-verde-escuro font-medium transition-colors">{l.label}</a>
            ))}
            <Link href="/acompanhamento" className="text-matssa-azul hover:text-matssa-verde-escuro font-medium transition-colors">Acompanhar Obra</Link>
            <Link href="/login" className="bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-matssa-azul/20">
              Área do Cliente
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setAberto(!aberto)}
            className="lg:hidden p-2 rounded-lg text-matssa-azul hover:bg-matssa-verde-claro"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
          >
            {aberto ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {aberto && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="px-4 py-4 flex flex-col">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={fechar} className="py-3 px-2 text-gray-700 font-medium border-b border-gray-50 hover:text-matssa-verde-escuro">{l.label}</a>
            ))}
            <Link href="/acompanhamento" onClick={fechar} className="py-3 px-2 text-matssa-azul font-medium border-b border-gray-50">Acompanhar Obra</Link>
            <Link href="/login" onClick={fechar} className="mt-4 text-center bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-6 py-3 rounded-full font-semibold">
              Área do Cliente
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
