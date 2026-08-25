import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'

async function FaqItem({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  return (
    <div className="border border-gray-200 rounded-xl mb-4 overflow-hidden bg-white">
      <details className="group">
        <summary className="flex justify-between items-center p-5 cursor-pointer list-none bg-gray-50 hover:bg-gray-100 transition-colors">
          <span className="font-bold text-[#1e3a5f]">{pergunta}</span>
          <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="p-5 text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
          {resposta}
        </div>
      </details>
    </div>
  )
}

export default async function ServicoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: servico } = await supabase
    .from('servicos')
    .select('*')
    .eq('id', id)
    .single()

  const { data: imagens } = await supabase
    .from('servico_imagens')
    .select('*')
    .eq('servico_id', id)
    .order('ordem', { ascending: true })

  const { data: faq } = await supabase
    .from('servico_faq')
    .select('*')
    .eq('servico_id', id)
    .order('ordem', { ascending: true })

  if (!servico) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Serviço não encontrado.</p>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/#servicos" className="inline-flex items-center gap-2 text-[#2d7a3e] font-semibold mb-8 hover:underline">
          <ArrowLeft className="w-5 h-5" /> Voltar para Serviços
        </Link>

        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-4">{servico.titulo}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{servico.descricao}</p>
        </header>

        {imagens && imagens.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8 border-l-4 border-[#2d7a3e] pl-4">
              Galeria e Detalhes
            </h2>
            <div className="space-y-12">
              {imagens.map((img: any) => (
                <div key={img.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="aspect-video w-full bg-gray-200 overflow-hidden">
                    <img 
                      src={img.imagem_url} 
                      alt={img.legenda || servico.titulo} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {img.legenda && (
                    <div className="p-6 bg-gray-50 border-t border-gray-100">
                      <p className="text-gray-700 leading-relaxed italic">
                        {img.legenda}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {faq && faq.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8 border-l-4 border-[#2d7a3e] pl-4">
              Perguntas Frequentes (FAQ)
            </h2>
            <div className="space-y-4">
              {faq.map((item: any) => (
                <FaqItem key={item.id} pergunta={item.pergunta} resposta={item.resposta} />
              ))}
            </div>
          </section>
        )}

        <div className="bg-[#1e3a5f] rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Precisa de mais informações sobre {servico.titulo}?</h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Nossa equipe está pronta para analisar seu projeto e oferecer a melhor solução técnica.
          </p>
          <Link href="/" className="inline-block bg-[#2d7a3e] hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg">
            Solicitar Orçamento
          </Link>
        </div>

      </div>
    </main>
  )
}