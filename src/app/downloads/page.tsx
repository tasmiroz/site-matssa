import type { Metadata } from 'next'
import { Download, ExternalLink } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { carregarTextosEContato } from '@/utils/site-dados'
import { DOWNLOADS } from '@/utils/downloads'

export const metadata: Metadata = {
  title: 'Downloads',
  description: 'Baixe o portfólio da MATSSA Soluções Sustentáveis em PDF: serviços, obras realizadas e clientes atendidos.',
  alternates: { canonical: '/downloads' },
}

export default async function DownloadsPage() {
  const { textos, contato } = await carregarTextosEContato(await createClient())

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-gray-50 pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-matssa-azul mb-3">Downloads</h1>
            <p className="text-xl text-gray-600 leading-relaxed">Baixe nossos materiais em PDF, sem cadastro.</p>
          </header>

          <ul className="space-y-6">
            {DOWNLOADS.map((d) => (
              <li key={d.arquivo} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col sm:flex-row gap-6 md:gap-10 sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.capa} alt={`Capa: ${d.titulo}`} width={480} height={679} className="w-40 md:w-52 h-auto rounded-lg shadow-lg flex-shrink-0" />
                <div>
                  <h2 className="text-2xl font-bold text-matssa-azul mb-2">{d.titulo}</h2>
                  <p className="text-gray-700 leading-relaxed mb-2">{d.descricao}</p>
                  <p className="text-sm text-gray-500 mb-6">{d.detalhes}</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={d.arquivo} download={d.nomeAoBaixar} className="inline-flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-6 py-3 rounded-full font-semibold transition-colors">
                      <Download aria-hidden className="w-5 h-5" /> Baixar PDF
                    </a>
                    <a href={d.arquivo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-matssa-azul text-matssa-azul hover:bg-matssa-azul hover:text-white px-6 py-3 rounded-full font-semibold transition-colors">
                      <ExternalLink aria-hidden className="w-5 h-5" /> Abrir no navegador
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter contato={contato} texto={textos.rodape_texto} responsavel={textos.rodape_responsavel} />
    </>
  )
}
