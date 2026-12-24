import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight, Users, Handshake, Building2 } from 'lucide-react'
import OrcamentoModal from '@/components/OrcamentoModal'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { EdicaoProvider, Editavel } from '@/components/edicao/Edicao'
import { formatarTelefone, linkLigar, linkWhatsapp } from '@/utils/contato'
import { IconeServico } from '@/utils/icone-servico'
import { imagemIlustrativa } from '@/utils/imagem-servico'
import { infoCampo, NUM_DIFERENCIAIS } from '@/utils/conteudo'
import { carregarTextosEContato } from '@/utils/site-dados'

export default async function Home() {
  const supabase = await createClient()

  const [{ textos, contato }, { data: servicosData }, { data: empresasData }, { data: fotosData }] = await Promise.all([
    carregarTextosEContato(supabase),
    supabase.from('servicos').select('id, titulo, descricao').eq('ativo', true).order('ordem', { ascending: true }),
    supabase.from('empresas_parceiras').select('id, nome, logo_url, descricao').eq('ativo', true).order('ordem', { ascending: true }),
    supabase.from('servico_imagens').select('servico_id, imagem_url').order('ordem', { ascending: true }),
  ])

  const servicos = servicosData ?? []
  // Foto do cartão: a primeira foto real do serviço; sem ela, a ilustrativa
  const fotoDe = (s: { id: number; titulo: string }) => {
    const real = fotosData?.find((f) => f.servico_id === s.id)?.imagem_url as string | undefined
    const src = real ?? imagemIlustrativa(s.titulo)?.src
    return src ? { src, ilustrativa: !real } : null
  }
  const nomesServicos = servicos.map((s) => s.titulo as string)

  // Texto editável no modo edição (e texto normal para os visitantes)
  const T = (secao: string, chave: string) => {
    const { rotulo, multilinha } = infoCampo(secao, chave)
    return <Editavel secao={secao} chave={chave} valor={textos[`${secao}_${chave}`]} rotulo={rotulo} multilinha={multilinha} />
  }

  const orcamento = (
    <OrcamentoModal whatsapp={contato.whatsapp} email={contato.email} servicos={nomesServicos} variante="verde" texto={textos.hero_botao_orcamento} />
  )

  return (
    <EdicaoProvider>
      <main className="min-h-screen bg-white font-sans text-gray-800">
        <SiteHeader />

        {/* ================= HERO (INÍCIO) ================= */}
        <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-matssa-azul-escuro via-matssa-azul to-matssa-verde-escuro">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/obras/topo.webp" alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity" />
          <div aria-hidden className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-matssa-verde/25 blur-3xl"></div>
          <div aria-hidden className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-matssa-verde animate-pulse"></span>
              {T('hero', 'tag')}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">{T('hero', 'titulo')}</h1>

            <p className="text-lg md:text-xl text-blue-50/90 max-w-3xl mx-auto mb-10 leading-relaxed">{T('hero', 'subtitulo')}</p>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10 text-left">
              {[Users, Handshake, Building2].map((Icone, i) => (
                <li key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                  <Icone aria-hidden className="w-9 h-9 text-matssa-verde flex-shrink-0" />
                  <div>
                    <p className="text-white font-bold text-lg leading-tight">{T('hero', `destaque${i + 1}_titulo`)}</p>
                    <p className="text-blue-50/90 text-sm mt-1">{T('hero', `destaque${i + 1}_texto`)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {orcamento}
              <a href="#servicos" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full font-bold hover:bg-white/20 transition-all text-center">
                {T('hero', 'botao_servicos')}
              </a>
            </div>
          </div>
        </section>

        {/* ================= SERVIÇOS ================= */}
        <section id="servicos" className="py-20 lg:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">{T('servicos', 'titulo_pequeno')}</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">{T('servicos', 'titulo_principal')}</h3>
              <p className="text-gray-600 text-lg">{T('servicos', 'subtitulo')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicos.map((servico) => {
                const foto = fotoDe(servico)
                return (
                <Link key={servico.id} href={`/servico/${servico.id}`} className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group overflow-hidden flex flex-col h-full">
                  {foto ? (
                    <div className="relative h-44 overflow-hidden bg-gray-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={foto.src} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {foto.ilustrativa && <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded">Imagem ilustrativa</span>}
                    </div>
                  ) : (
                    <div className="h-2 bg-gradient-to-r from-matssa-azul to-matssa-verde"></div>
                  )}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="w-14 h-14 rounded-2xl bg-matssa-verde-claro text-matssa-verde-escuro flex items-center justify-center mb-5 group-hover:bg-matssa-verde group-hover:text-matssa-noite transition-colors">
                      <IconeServico titulo={servico.titulo} className="w-7 h-7" />
                    </div>
                    <h4 className="text-xl font-bold text-matssa-azul mb-3">{servico.titulo}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{servico.descricao}</p>
                    <span className="text-matssa-verde-escuro font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                      Saiba mais <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= SOBRE NÓS ================= */}
        <section id="sobre" className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">{T('sobre', 'titulo_secao')}</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">{T('sobre', 'subtitulo_secao')}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              {['historia', 'missao', 'visao', 'valores'].map((item) => (
                <div key={item} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 border-l-4 border-l-matssa-verde">
                  <h4 className="text-2xl font-bold text-matssa-azul mb-4">{T('sobre', `${item}_titulo`)}</h4>
                  <p className="text-gray-600 leading-relaxed">{T('sobre', `${item}_texto`)}</p>
                </div>
              ))}
            </div>

            {/* Empresas Parceiras (só aparece se houver alguma visível) */}
            {empresasData && empresasData.length > 0 && (
              <div className="mt-12">
                <h3 className="text-3xl font-bold text-matssa-azul text-center mb-12">{T('empresas', 'titulo')}</h3>
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {empresasData.map((empresa) => (
                    <li key={empresa.id} className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center justify-center min-h-40">
                      {empresa.logo_url ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={empresa.logo_url} alt="" loading="lazy" className="h-20 w-full object-contain mb-3" />
                          <p className="font-semibold text-gray-700 text-sm">{empresa.nome}</p>
                        </>
                      ) : (
                        <p className="font-bold text-matssa-azul text-lg md:text-2xl leading-tight">{empresa.nome}</p>
                      )}
                      {empresa.descricao && <p className="text-gray-600 text-sm mt-1">{empresa.descricao}</p>}
                    </li>
                  ))}
                  <li className="p-4 md:p-6 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-center min-h-40">
                    <p className="font-bold text-matssa-azul text-lg md:text-2xl leading-tight">{T('empresas', 'final')}</p>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* ================= DIFERENCIAIS ================= */}
        <section id="diferenciais" className="py-20 lg:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">{T('diferenciais', 'titulo_pequeno')}</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">{T('diferenciais', 'titulo_principal')}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: NUM_DIFERENCIAIS }, (_, i) => i + 1).map((n) => (
                <div key={n} className="flex items-start gap-4 p-6 rounded-2xl bg-white hover:bg-matssa-verde-claro transition-colors border border-gray-100">
                  <div className="w-12 h-12 bg-matssa-verde rounded-xl flex items-center justify-center flex-shrink-0 text-matssa-noite shadow-lg shadow-matssa-verde/30">
                    <span className="text-xl font-bold">{n}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-matssa-azul mb-2 text-lg">{T('diferenciais', `item${n}_titulo`)}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{T('diferenciais', `item${n}_texto`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTATO ================= */}
        <section id="contato" className="py-20 lg:py-24 bg-gradient-to-br from-matssa-azul-escuro via-matssa-azul to-matssa-verde-escuro relative overflow-hidden">
          <div aria-hidden className="absolute -top-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-matssa-verde/20 blur-3xl"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{T('contato', 'titulo')}</h2>
              <p className="text-blue-50 text-lg max-w-2xl mx-auto">{T('contato', 'subtitulo')}</p>
            </div>

            <div className={`grid grid-cols-1 gap-6 mx-auto mb-12 ${contato.escritorio ? 'md:grid-cols-2 lg:grid-cols-4 max-w-6xl' : 'md:grid-cols-3 max-w-4xl'}`}>
              <a href={`mailto:${contato.email}`} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
                <div className="w-14 h-14 bg-matssa-verde rounded-full flex items-center justify-center mx-auto mb-4 text-matssa-noite">
                  <Mail className="w-7 h-7" />
                </div>
                <h4 className="text-white font-bold mb-2">Email</h4>
                <p className="text-blue-50 text-sm break-all">{contato.email}</p>
              </a>

              <a href={linkWhatsapp(contato.whatsapp)} target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-matssa-azul">
                  <Phone className="w-7 h-7" />
                </div>
                <h4 className="text-white font-bold mb-2">Telefone / WhatsApp</h4>
                <p className="text-white font-semibold">{formatarTelefone(contato.whatsapp)}</p>
                <p className="text-blue-50 text-sm">{T('contato', 'telefone_texto')}</p>
              </a>

              {contato.escritorio && (
                <a href={linkLigar(contato.escritorio)} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-matssa-azul">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-white font-bold mb-2">Escritório</h4>
                  <p className="text-white font-semibold">{formatarTelefone(contato.escritorio)}</p>
                </a>
              )}

              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center">
                <div className="w-14 h-14 bg-matssa-verde rounded-full flex items-center justify-center mx-auto mb-4 text-matssa-noite">
                  <MapPin className="w-7 h-7" />
                </div>
                <h4 className="text-white font-bold mb-2">Endereço</h4>
                <p className="text-blue-50 text-sm">{contato.endereco}</p>
              </div>
            </div>

            <div className="text-center">{orcamento}</div>
          </div>
        </section>

        <SiteFooter contato={contato} texto={T('rodape', 'texto')} responsavel={T('rodape', 'responsavel')} />

        {/* Botão flutuante do WhatsApp */}
        <a
          href={linkWhatsapp(contato.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#1ebe5b] text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-40 flex items-center justify-center"
          aria-label="Conversar no WhatsApp"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
      </main>
    </EdicaoProvider>
  )
}
