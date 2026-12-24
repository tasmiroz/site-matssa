import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, ChevronDown, FileCheck2 } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import OrcamentoModal from '@/components/OrcamentoModal'
import { carregarTextosEContato } from '@/utils/site-dados'
import { IconeServico } from '@/utils/icone-servico'
import { imagemIlustrativa } from '@/utils/imagem-servico'
import { SECOES_SERVICO, linhas } from '@/utils/servico-secoes'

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
  const [{ data: imagens }, { data: faq }, { textos, contato }, { data: todos }] = await Promise.all([
    supabase.from('servico_imagens').select('*').eq('servico_id', id).order('ordem', { ascending: true }),
    supabase.from('servico_faq').select('*').eq('servico_id', id).order('ordem', { ascending: true }),
    carregarTextosEContato(supabase),
    supabase.from('servicos').select('id, titulo, descricao').eq('ativo', true).order('ordem', { ascending: true }),
  ])

  const ilustrativa = imagens?.length ? null : imagemIlustrativa(servico.titulo)
  const lista = todos ?? []
  const nomesServicos = lista.map((s) => s.titulo as string)
  const secoes = SECOES_SERVICO.map((s) => ({ ...s, itens: linhas(servico[s.chave]) })).filter((s) => s.itens.length > 0)
  const cartoes = secoes.filter((s) => s.chave === 'itens' || s.chave === 'sinais')
  const entregas = secoes.find((s) => s.chave === 'entregas')
  const etapas = secoes.find((s) => s.chave === 'etapas')

  // Os 3 serviços seguintes na ordem do site (volta ao início no fim da lista)
  const posicao = lista.findIndex((s) => s.id === servico.id)
  const outros = [...lista.slice(posicao + 1), ...lista.slice(0, Math.max(posicao, 0))].slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-gray-50 pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/#servicos" className="inline-flex items-center gap-2 text-matssa-verde-escuro font-semibold mb-8 hover:underline">
            <ArrowLeft className="w-5 h-5" /> Voltar para Serviços
          </Link>

          <header className="mb-10 flex flex-col sm:flex-row gap-6 sm:items-center">
            <div className="w-20 h-20 rounded-3xl bg-matssa-verde text-matssa-noite flex items-center justify-center flex-shrink-0 shadow-lg shadow-matssa-verde/30">
              <IconeServico titulo={servico.titulo} className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-matssa-azul mb-3">{servico.titulo}</h1>
              <p className="text-xl text-gray-600 leading-relaxed">{servico.descricao}</p>
            </div>
          </header>

          {ilustrativa && (
            <figure className="mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ilustrativa.src} alt="" width={1200} height={675} className="w-full h-56 md:h-80 object-cover rounded-2xl" />
              <figcaption className="text-xs text-gray-500 mt-2">Imagem ilustrativa. Foto: {ilustrativa.autor} / Unsplash</figcaption>
            </figure>
          )}

          {cartoes.length > 0 && (
            <div className={`grid grid-cols-1 gap-6 mb-8 ${cartoes.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {cartoes.map((s) => (
                <section key={s.chave} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
                  <h2 className="text-xl font-bold text-matssa-azul mb-5">{s.titulo}</h2>
                  <ul className="space-y-3">
                    {s.itens.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                        {s.chave === 'itens'
                          ? <Check aria-hidden className="w-5 h-5 mt-0.5 text-matssa-verde-escuro flex-shrink-0" />
                          : <span aria-hidden className="w-2 h-2 mt-2 mx-1.5 rounded-full bg-matssa-azul flex-shrink-0" />}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          {entregas && (
            <section className="bg-matssa-verde-claro rounded-2xl p-6 md:p-8 mb-8">
              <h2 className="text-xl font-bold text-matssa-azul mb-5">{entregas.titulo}</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                {entregas.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                    <FileCheck2 aria-hidden className="w-5 h-5 mt-0.5 text-matssa-verde-escuro flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {etapas && (
            <section className="mb-12 mt-12">
              <h2 className="text-2xl font-bold text-matssa-azul mb-8 border-l-4 border-matssa-verde pl-4">{etapas.titulo}</h2>
              <ol className="space-y-5">
                {etapas.itens.map((item, i) => (
                  <li key={item} className="flex items-start gap-4 text-gray-700 leading-relaxed">
                    <span aria-hidden className="w-9 h-9 rounded-full bg-matssa-azul text-white font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                    <span className="pt-1">{item}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {imagens && imagens.length > 0 && (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-matssa-azul mb-8 border-l-4 border-matssa-verde pl-4">Fotos de serviços realizados</h2>
              <div className="columns-1 md:columns-2 gap-6">
                {imagens.map((img) => (
                  <figure key={img.id} className="mb-6 break-inside-avoid bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.imagem_url} alt={img.legenda || servico.titulo} loading="lazy" className="w-full h-auto bg-gray-200" />
                    {img.legenda && <figcaption className="p-4 text-sm text-gray-700 leading-relaxed">{img.legenda}</figcaption>}
                  </figure>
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

          {outros.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-matssa-azul mb-6">Outros serviços</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {outros.map((s) => (
                  <Link key={s.id} href={`/servico/${s.id}`} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col">
                    <IconeServico titulo={s.titulo} className="w-7 h-7 text-matssa-verde-escuro mb-4" />
                    <h3 className="font-bold text-matssa-azul mb-2">{s.titulo}</h3>
                    <p className="text-sm text-gray-600 mb-4 flex-grow">{s.descricao}</p>
                    <span className="text-matssa-verde-escuro font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Saiba mais <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter contato={contato} texto={textos.rodape_texto} responsavel={textos.rodape_responsavel} />
    </>
  )
}
