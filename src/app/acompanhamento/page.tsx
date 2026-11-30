import type { Metadata } from "next";
import Link from "next/link";
import { HardHat, ArrowLeft, Wrench, CheckCircle2 } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import SiteHeader from "@/components/SiteHeader";
import { montarContato, linkWhatsapp } from "@/utils/contato";

export const metadata: Metadata = {
  title: "Acompanhar Obra",
  description: "Em breve: acompanhe sua obra com a MATSSA em tempo real — cronograma, fotos e laudos.",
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

          <h1 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">Área em Construção</h1>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Estamos desenvolvendo o sistema de <strong>Acompanhamento de Obra em Tempo Real</strong>.
            Em breve, você poderá fazer login aqui para ver fotos, cronograma e relatórios do seu projeto.
          </p>

          <div className="bg-matssa-verde-claro/60 border border-matssa-verde/30 rounded-xl p-6 mb-8 text-left">
            <h2 className="font-bold text-matssa-azul mb-3 flex items-center gap-2">
              <Wrench className="w-5 h-5" /> O que estará disponível em breve:
            </h2>
            <ul className="space-y-2 text-gray-600 text-sm">
              {["Cronograma interativo do seu projeto", "Galeria de fotos semanais da obra", "Downloads de laudos e notas fiscais"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-matssa-verde-escuro flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="flex items-center justify-center gap-2 bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-8 py-3 rounded-xl font-semibold transition-all">
              <ArrowLeft className="w-5 h-5" /> Voltar ao Site
            </Link>
            <a
              href={linkWhatsapp(contato.whatsapp, "Olá! Gostaria de falar com um engenheiro sobre minha obra.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white px-8 py-3 rounded-xl font-semibold transition-all"
            >
              Falar com um Engenheiro
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
