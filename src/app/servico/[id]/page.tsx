import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import OrcamentoModal from '@/components/OrcamentoModal'
import { montarContato } from '@/utils/contato'
import { IconeServico } from '@/utils/icone-servico'

type Params = { params: Promise<{ id: string }> }

// Uma única busca do serviço, usada pelo título da aba e pela página
const buscarServico = cache(async (id: string) => {
  if (!/^\d+$/.test(id)) return null
  const supabase = await createClient()
  const { data } = await supabase.from('servicos').select('*').eq('id', id).eq('ativo', true).maybeSingle()
  return data
})

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const servico = await buscarServico(id)
  if (!servico) return { title: 'Serviço não encontrado' }
  return {
    title: servico.titulo,
    description: servico.descricao,
    alternates: { canonical: `/servico/${id}` },
  }
}

export default async function ServicoPage({ params }: Params) {
  const { id } = await params
  const servico = await buscarServico(id)
  if (!servico) notFound()

  const supabase = await createClient()
  const [{ data: imagens }, { data: faq }, { data: configData }, { data: todos }] = await Promise.all([
    supabase.from('servico_imagens').select('*').eq('servico_id', id).order('ordem', { ascending: true }),
    supabase.from('servico_faq').select('*').eq('servico_id', id).order('ordem', { ascending: true }),
    supabase.from('config_empresa').select('chave, valor'),
    supabase.from('servicos').select('titulo').eq('ativo', true).order('ordem', { ascending: true }),
  ])

  const contato = montarContato(Object.fromEntries((configData ?? []).map((i) => [i.chave, i.valor])))
  const nomesServicos = (todos ?? []).map((s) => s.titulo as string)

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-gray-50 pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#servicos" className="inline-flex items-center gap-2 text-matssa-verde-escuro font-semibold mb-8 hover:underline">
            <ArrowLeft className="w-5 h-5" /> Voltar para Serviços
          </Link>

          <header className="mb-12 flex flex-col sm:flex-row gap-6 sm:items-center">
            <div className="w-20 h-20 rounded-3xl bg-matssa-verde text-matssa-noite flex items-center justify-center flex-shrink-0 shadow-lg shadow-matssa-verde/30">
              <IconeServico titulo={servico.titulo} className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-matssa-azul mb-3">{servico.titulo}</h1>
              <p className="text-xl text-gray-600 leading-relaxed">{servico.descricao}</p>
            </div>
          </header>

          {imagens && imagens.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-matssa-azul mb-8 border-l-4 border-matssa-verde pl-4">Galeria e Detalhes</h2>
              <div className="space-y-12">
                {imagens.map((img) => (
                  <div key={img.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="aspect-video w-full bg-gray-200 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.imagem_url} alt={img.legenda || servico.titulo} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                    {img.legenda && (
                      <div className="p-6 bg-gray-50 border-t border-gray-100">
                        <p className="text-gray-700 leading-relaxed italic">{img.legenda}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {faq && faq.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-matssa-azul mb-8 border-l-4 border-matssa-verde pl-4">Perguntas Frequentes</h2>
              <div className="space-y-4">
                {faq.map((item) => (
                  <details key={item.id} className="group border border-gray-200 rounded-xl overflow-hidden bg-white">
                    <summary className="flex justify-between items-center p-5 cursor-pointer list-none bg-gray-50 hover:bg-gray-100 transition-colors">
                      <span className="font-bold text-matssa-azul">{item.pergunta}</span>
                      <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="p-5 text-gray-600 leading-relaxed border-t border-gray-100">{item.resposta}</div>
                  </details>
                ))}
              </div>
            </section>
          )}

          <div className="bg-gradient-to-br from-matssa-azul-escuro to-matssa-azul rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Precisa de mais informações sobre {servico.titulo}?</h3>
            <p className="text-blue-50 mb-8 max-w-2xl mx-auto">
              Nossa equipe está pronta para analisar seu projeto e oferecer a melhor solução técnica.
            </p>
            <OrcamentoModal whatsapp={contato.whatsapp} email={contato.email} servicos={nomesServicos} servicoInicial={servico.titulo} variante="verde" />
          </div>
        </div>
      </main>
      <SiteFooter contato={contato} />
    </>
  )
}
