import type { Metadata } from "next";
import Link from "next/link";
import { HardHat, ArrowLeft, CheckCircle2, LogIn } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import SiteHeader from "@/components/SiteHeader";
import { montarContato, linkWhatsapp } from "@/utils/contato";

// Portal do Cliente (fica no sistema de gestão da MATSSA)
const URL_PORTAL_CLIENTE = "https://meu-sistema-matssa.vercel.app/cliente";

export const metadata: Metadata = {
  title: "Acompanhar Obra",
  description: "Portal do Cliente MATSSA: acompanhe suas obras em tempo real — andamento, fotos, histórico e financeiro.",
};

export default async function AcompanhamentoPage() {
  const supabase = await createClient();
  const { data: configData } = await supabase.from("config_empresa").select("chave, valor");
  const contato = montarContato(Object.fromEntries((configData ?? []).map((i) => [i.chave, i.valor])));

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 pt-28 pb-16">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 text-center">
          <div className="w-24 h-24 bg-matssa-verde-claro rounded-full flex items-center justify-center mx-auto mb-6">
            <HardHat className="w-12 h-12 text-matssa-verde-escuro" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">Portal do Cliente</h1>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Acompanhe <strong>todas as obras do seu CNPJ</strong> em tempo real, de qualquer lugar.
          </p>

          <div className="bg-matssa-verde-claro/60 border border-matssa-verde/30 rounded-xl p-6 mb-8 text-left">
            <ul className="space-y-2 text-gray-700">
              {[
                "Andamento de cada obra, etapa por etapa",
                "Fotos dos serviços realizados",
                "Histórico com tudo o que já foi feito",
                "Cobranças: em aberto, vencidas e pagas",
                "Fale com a gente pelo WhatsApp direto do portal",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-matssa-verde-escuro flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={URL_PORTAL_CLIENTE}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-matssa-azul/20 mb-4"
          >
            <LogIn className="w-5 h-5" /> Entrar no Portal do Cliente
          </a>
          <p className="text-sm text-gray-500 mb-8">Entre com o CNPJ da sua empresa e a senha enviada pela MATSSA.</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center border-t border-gray-100 pt-8">
            <Link href="/" className="flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-all">
              <ArrowLeft className="w-5 h-5" /> Voltar ao site
            </Link>
            <a
              href={linkWhatsapp(contato.whatsapp, "Olá! Gostaria de receber acesso ao Portal do Cliente para acompanhar minhas obras.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white px-6 py-3 rounded-xl font-semibold transition-all"
            >
              Ainda não tenho acesso
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
