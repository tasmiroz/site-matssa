import type { Metadata } from "next";
import Link from "next/link";
import { HardHat, ArrowLeft, CheckCircle2 } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import SiteHeader from "@/components/SiteHeader";
import EntrarAcompanhamento from "@/components/EntrarAcompanhamento";
import { montarContato, linkWhatsapp } from "@/utils/contato";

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
      <main className="min-h-screen bg-gray-50 px-4 pt-28 pb-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Login */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 lg:order-2">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-matssa-verde-claro rounded-full flex items-center justify-center mx-auto mb-4">
                <HardHat className="w-8 h-8 text-matssa-verde-escuro" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-matssa-azul">Acompanhar Obra</h1>
              <p className="text-gray-500 text-sm mt-2">Entre com o CNPJ da sua empresa e a senha enviada pela MATSSA.</p>
            </div>
            <EntrarAcompanhamento whatsappAjuda={linkWhatsapp(contato.whatsapp, "Olá! Preciso de acesso (ou de uma nova senha) para acompanhar minhas obras no Portal do Cliente.")} />
          </div>

          {/* O que o cliente encontra */}
          <div className="lg:order-1 lg:pt-6">
            <p className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">Portal do Cliente</p>
            <h2 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">Suas obras na palma da mão</h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Acompanhe <strong>todas as obras do seu CNPJ</strong> em tempo real, de qualquer lugar.
            </p>
            <ul className="space-y-3 text-gray-700 mb-8">
              {[
                "Andamento de cada obra, etapa por etapa",
                "Fotos dos serviços realizados",
                "Histórico com tudo o que já foi feito",
                "Cobranças: em aberto, vencidas e pagas",
                "Fale com a gente pelo WhatsApp direto do portal",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-matssa-verde-escuro flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/" className="inline-flex items-center gap-2 text-matssa-azul font-semibold hover:underline">
              <ArrowLeft className="w-5 h-5" /> Voltar ao site
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
