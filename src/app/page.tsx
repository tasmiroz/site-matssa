import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import OrcamentoModal from '@/components/OrcamentoModal'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import { montarContato, formatarTelefone, linkWhatsapp } from '@/utils/contato'
import { IconeServico } from '@/utils/icone-servico'

type Linha = Record<string, string>

export default async function Home() {
  const supabase = await createClient()

  // Busca tudo em paralelo
  const [{ data: configData }, { data: textosData }, { data: servicosData }, { data: empresasData }] = await Promise.all([
    supabase.from('config_empresa').select('chave, valor'),
    supabase.from('secao_textos').select('*'),
    supabase.from('servicos').select('*').eq('ativo', true).order('ordem', { ascending: true }),
    supabase.from('empresas_parceiras').select('*').eq('ativo', true).order('ordem', { ascending: true }),
  ])

  const config: Linha = Object.fromEntries((configData ?? []).map((i: Linha) => [i.chave, i.valor]))
  const textos: Linha = Object.fromEntries((textosData ?? []).map((i: Linha) => [`${i.secao}_${i.chave}`, i.valor]))
  const contato = montarContato(config)
  const servicos = servicosData ?? []
  const nomesServicos = servicos.map((s) => s.titulo as string)

  return (
    <main className="min-h-screen bg-white font-sans text-gray-800">
      <SiteHeader />

      {/* ================= HERO (INÍCIO) ================= */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-matssa-azul-escuro via-matssa-azul to-matssa-verde-escuro">
        <div aria-hidden className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-matssa-verde/25 blur-3xl"></div>
        <div aria-hidden className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-white/10 blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-matssa-verde animate-pulse"></span>
            {textos.hero_tag || 'Soluções completas para condomínios, empresas e indústrias'}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {textos.hero_titulo || 'Energia que economiza e valoriza'}
          </h1>

          <p className="text-lg md:text-xl text-blue-50/90 max-w-3xl mx-auto mb-10 leading-relaxed">
            {textos.hero_subtitulo || 'Manutenção elétrica, eficiência energética e gestão inteligente para o seu patrimônio.'}
          </p>

          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 mb-10 shadow-2xl">
            <span className="text-5xl font-extrabold text-matssa-verde leading-none whitespace-nowrap">
              {textos.hero_economia_numero || '98'}%
            </span>
            <span className="text-left text-white font-semibold leading-snug max-w-[12rem]">
              {textos.hero_economia_texto || 'de economia na conta de energia'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <OrcamentoModal whatsapp={contato.whatsapp} email={contato.email} servicos={nomesServicos} variante="verde" />
            <a href="#servicos" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-full font-bold hover:bg-white/20 transition-all text-center">
              {textos.hero_botao_servicos || 'Conhecer Serviços'}
            </a>
          </div>
        </div>
      </section>

      {/* ================= SERVIÇOS ================= */}
      <section id="servicos" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">
              {textos.servicos_titulo_pequeno || 'Nossas Soluções'}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">
              {textos.servicos_titulo_principal || 'Serviços Especializados'}
            </h3>
            <p className="text-gray-600 text-lg">
              {textos.servicos_subtitulo || 'Qualidade e conformidade técnica em cada projeto.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicos.map((servico) => (
                <Link key={servico.id} href={`/servico/${servico.id}`} className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 group overflow-hidden flex flex-col h-full">
                  <div className="h-2 bg-gradient-to-r from-matssa-azul to-matssa-verde"></div>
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
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOBRE NÓS ================= */}
      <section id="sobre" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">
              {textos.sobre_titulo_secao || 'Sobre a MATSSA'}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">
              {textos.sobre_subtitulo_secao || 'Conheça nossa história e valores'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {[
              [textos.sobre_historia_titulo || 'Nossa História', textos.sobre_historia_texto || 'A MATSSA nasceu da paixão por energia eficiente e sustentável, tornando-se referência no mercado.'],
              [textos.sobre_missao_titulo || 'Missão', textos.sobre_missao_texto || 'Proporcionar soluções energéticas sustentáveis com excelência técnica e atendimento de qualidade.'],
              [textos.sobre_visao_titulo || 'Visão', textos.sobre_visao_texto || 'Ser líder em eficiência energética e manutenção elétrica, destacando-se pela inovação.'],
              [textos.sobre_valores_titulo || 'Valores', textos.sobre_valores_texto || 'Comprometimento, inovação, sustentabilidade, ética e foco total no cliente.'],
            ].map(([titulo, texto]) => (
              <div key={titulo} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 border-l-4 border-l-matssa-verde">
                <h4 className="text-2xl font-bold text-matssa-azul mb-4">{titulo}</h4>
                <p className="text-gray-600 leading-relaxed">{texto}</p>
              </div>
            ))}
          </div>

          {/* Empresas Parceiras (só aparece se houver alguma cadastrada) */}
          {empresasData && empresasData.length > 0 && (
            <div className="mt-12">
              <h3 className="text-3xl font-bold text-matssa-azul text-center mb-12">Empresas que Confiam em Nós</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {empresasData.map((empresa) => (
                  <div key={empresa.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={empresa.logo_url} alt={empresa.nome} loading="lazy" className="w-24 h-24 object-contain mb-4 bg-gray-50 p-2 rounded-lg" />
                    <h4 className="font-bold text-matssa-azul mb-2">{empresa.nome}</h4>
                    <p className="text-gray-600 text-sm">{empresa.descricao}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= DIFERENCIAIS ================= */}
      <section id="diferenciais" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">Por que a MATSSA?</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">Vantagens que fazem a diferença</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: 1, title: 'Redução de Custos', desc: 'Geração solar, BESS e eficiência energética reduzem sua conta em até 98%.' },
              { num: 2, title: 'Segurança e Conformidade', desc: 'Todos os serviços seguem normas técnicas (NBR 5410, 5419) com laudos.' },
              { num: 3, title: 'Manutenção Preventiva', desc: 'Planos personalizados que evitam paradas inesperadas e aumentam a vida útil.' },
              { num: 4, title: 'Gestão Inteligente', desc: 'Correção de reativo, horário de ponta com BESS e redução de demanda.' },
              { num: 5, title: 'Valorização do Imóvel', desc: 'Condomínios com eficiência energética se destacam no mercado.' },
              { num: 6, title: 'Laudos e Documentação', desc: 'Emissão de laudos técnicos completos para subestações, SPDA e mais.' },
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-4 p-6 rounded-2xl bg-white hover:bg-matssa-verde-claro transition-colors border border-gray-100">
                <div className="w-12 h-12 bg-matssa-verde rounded-xl flex items-center justify-center flex-shrink-0 text-matssa-noite shadow-lg shadow-matssa-verde/30">
                  <span className="text-xl font-bold">{item.num}</span>
                </div>
                <div>
                  <h4 className="font-bold text-matssa-azul mb-2 text-lg">{item.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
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
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto para economizar até 98% na sua conta de energia?
            </h2>
            <p className="text-blue-50 text-lg max-w-2xl mx-auto">
              Agende uma visita técnica gratuita e descubra como a MATSSA pode transformar a eficiência do seu patrimônio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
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
              <p className="text-blue-50 text-sm">Atendimento 24h para emergências</p>
            </a>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center">
              <div className="w-14 h-14 bg-matssa-verde rounded-full flex items-center justify-center mx-auto mb-4 text-matssa-noite">
                <MapPin className="w-7 h-7" />
              </div>
              <h4 className="text-white font-bold mb-2">Endereço</h4>
              <p className="text-blue-50 text-sm">{contato.endereco}</p>
            </div>
          </div>

          <div className="text-center">
            <OrcamentoModal whatsapp={contato.whatsapp} email={contato.email} servicos={nomesServicos} variante="verde" />
          </div>
        </div>
      </section>

      <SiteFooter contato={contato} />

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
  )
}
