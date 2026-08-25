import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import OrcamentoModal from '@/components/OrcamentoModal'

export default async function Home() {
  const supabase = await createClient()
  
  // 1. Buscar configurações da empresa (Logo, WhatsApp, Email, Endereço)
  const { data: configData } = await supabase.from('config_empresa').select('chave, valor')
  const config = configData?.reduce((acc: any, item: any) => {
    acc[item.chave] = item.valor
    return acc
  }, {}) || {}

  // 2. Buscar textos editáveis de todas as seções
  const { data: textosData } = await supabase.from('secao_textos').select('*')
  const textos = textosData?.reduce((acc: any, item: any) => {
    acc[`${item.secao}_${item.chave}`] = item.valor
    return acc
  }, {}) || {}

  // 3. Buscar serviços ativos
  const { data: servicosData } = await supabase
    .from('servicos')
    .select('*')
    .eq('ativo', true)
    .order('ordem', { ascending: true })

  // 4. Buscar empresas parceiras
  const { data: empresasData } = await supabase
    .from('empresas_parceiras')
    .select('*')
    .eq('ativo', true)
    .order('ordem', { ascending: true })

  const whatsappLink = config.whatsapp ? `https://wa.me/${config.whatsapp}` : 'https://wa.me/5586999205088'
  const emailLink = config.email_contato ? `mailto:${config.email_contato}` : 'mailto:matssaengenharia@gmail.com'
  const logoUrl = config.logo_url || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'

  return (
    <main className="min-h-screen bg-white font-sans text-gray-800">
      {/* ================= NAVBAR ================= */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <img src={logoUrl} alt="Logo MATSSA" className="h-10 w-auto object-contain group-hover:scale-105 transition-transform" />
              <div>
                <span className="text-xl font-bold text-[#1e3a5f] tracking-tight block">MATSSA</span>
                <span className="text-xs text-[#2d7a3e] font-semibold tracking-wider block">SOLUÇÕES</span>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-6">
              <a href="#inicio" className="text-gray-600 hover:text-[#2d7a3e] font-medium transition-colors">Início</a>
              <a href="#servicos" className="text-gray-600 hover:text-[#2d7a3e] font-medium transition-colors">Serviços</a>
              <a href="#sobre" className="text-gray-600 hover:text-[#2d7a3e] font-medium transition-colors">Sobre</a>
              <a href="#diferenciais" className="text-gray-600 hover:text-[#2d7a3e] font-medium transition-colors">Diferenciais</a>
              <a href="#contato" className="text-gray-600 hover:text-[#2d7a3e] font-medium transition-colors">Contato</a>
              <Link href="/acompanhamento" className="text-[#1e3a5f] hover:text-[#2d7a3e] font-medium transition-colors">Acompanhar Obra</Link>
              <Link href="/login" className="bg-[#2d7a3e] hover:bg-green-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-green-500/20">
                Área do Cliente
              </Link>
            </div>

            <div className="md:hidden">
              <Link href="/login" className="text-[#2d7a3e] font-semibold text-sm bg-green-50 px-4 py-2 rounded-full">Entrar</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= HERO (INÍCIO) ================= */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#1e3a5f] via-blue-900 to-[#2d7a3e]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-green-100 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            {textos.hero_tag || 'Soluções completas para condomínios, empresas e indústrias'}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {textos.hero_titulo || 'Energia que economiza e valoriza'}
          </h1>
          
          <p className="text-lg md:text-xl text-blue-100/90 max-w-3xl mx-auto mb-10 leading-relaxed">
            {textos.hero_subtitulo || 'Manutenção elétrica, eficiência energética e gestão inteligente para o seu patrimônio.'}
          </p>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 max-w-2xl mx-auto mb-10 shadow-2xl">
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-green-400">{textos.hero_economia_numero || '98'}</span>
                <span className="text-2xl font-bold text-green-400">%</span>
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-lg">de economia</div>
                <div className="text-blue-200 text-sm">{textos.hero_economia_texto || 'na conta de energia'}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <OrcamentoModal whatsappLink={whatsappLink} emailLink={emailLink} />
            <a href="#servicos" className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all text-center">
              {textos.hero_botao_servicos || 'Conhecer Serviços'}
            </a>
          </div>
        </div>
      </section>

      {/* ================= SERVIÇOS ================= */}
      <section id="servicos" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#2d7a3e] font-bold tracking-wide uppercase text-sm mb-3">
              {textos.servicos_titulo_pequeno || 'Nossas Soluções'}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
              {textos.servicos_titulo_principal || 'Serviços Especializados'}
            </h3>
            <p className="text-gray-600 text-lg">
              {textos.servicos_subtitulo || 'Qualidade e conformidade técnica em cada projeto.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicosData?.map((servico: any) => (
              <div key={servico.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group overflow-hidden flex flex-col h-full">
                <div className="h-48 overflow-hidden relative bg-gray-200">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-100">
                    <span className="text-5xl">⚡</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-[#1e3a5f] mb-3">{servico.titulo}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{servico.descricao}</p>
                  <Link href={`/servico/${servico.id}`} className="text-[#2d7a3e] font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    Saiba mais <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOBRE NÓS ================= */}
      <section id="sobre" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#2d7a3e] font-bold tracking-wide uppercase text-sm mb-3">
              {textos.sobre_titulo_secao || 'Sobre a MATSSA'}
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
              {textos.sobre_subtitulo_secao || 'Conheça nossa história e valores'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h4 className="text-2xl font-bold text-[#1e3a5f] mb-4">{textos.sobre_historia_titulo || 'Nossa História'}</h4>
              <p className="text-gray-600 leading-relaxed">{textos.sobre_historia_texto || 'A MATSSA nasceu da paixão por energia eficiente e sustentável, tornando-se referência no mercado.'}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h4 className="text-2xl font-bold text-[#1e3a5f] mb-4">{textos.sobre_missao_titulo || 'Missão'}</h4>
              <p className="text-gray-600 leading-relaxed">{textos.sobre_missao_texto || 'Proporcionar soluções energéticas sustentáveis com excelência técnica e atendimento de qualidade.'}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h4 className="text-2xl font-bold text-[#1e3a5f] mb-4">{textos.sobre_visao_titulo || 'Visão'}</h4>
              <p className="text-gray-600 leading-relaxed">{textos.sobre_visao_texto || 'Ser líder em eficiência energética e manutenção elétrica, destacando-se pela inovação.'}</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h4 className="text-2xl font-bold text-[#1e3a5f] mb-4">{textos.sobre_valores_titulo || 'Valores'}</h4>
              <p className="text-gray-600 leading-relaxed">{textos.sobre_valores_texto || 'Comprometimento, inovação, sustentabilidade, ética e foco total no cliente.'}</p>
            </div>
          </div>

          {/* Empresas Parceiras */}
          <div className="mt-12">
            <h3 className="text-3xl font-bold text-[#1e3a5f] text-center mb-12">Empresas que Confiam em Nós</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {empresasData && empresasData.length > 0 ? empresasData.map((empresa: any) => (
                <div key={empresa.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center flex flex-col items-center">
                  <img src={empresa.logo_url} alt={empresa.nome} className="w-24 h-24 object-contain mb-4 bg-gray-50 p-2 rounded-lg" />
                  <h4 className="font-bold text-[#1e3a5f] mb-2">{empresa.nome}</h4>
                  <p className="text-gray-600 text-sm">{empresa.descricao}</p>
                </div>
              )) : (
                <p className="text-center text-gray-500 col-span-3">Nenhuma empresa cadastrada ainda.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= DIFERENCIAIS ================= */}
      <section id="diferenciais" className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#2d7a3e] font-bold tracking-wide uppercase text-sm mb-3">Por que a MATSSA?</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">Vantagens que fazem a diferença</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: 1, title: 'Redução de Custos', desc: 'Geração solar, BESS e eficiência energética reduzem sua conta em até 98%.' },
              { num: 2, title: 'Segurança e Conformidade', desc: 'Todos os serviços seguem normas técnicas (NBR 5410, 5419) com laudos.' },
              { num: 3, title: 'Manutenção Preventiva', desc: 'Planos personalizados que evitam paradas inesperadas e aumentam a vida útil.' },
              { num: 4, title: 'Gestão Inteligente', desc: 'Correção de reativo, horário de ponta com BESS e redução de demanda.' },
              { num: 5, title: 'Valorização do Imóvel', desc: 'Condomínios com eficiência energética se destacam no mercado.' },
              { num: 6, title: 'Laudos e Documentação', desc: 'Emissão de laudos técnicos completos para subestações, SPDA e mais.' }
            ].map((item) => (
              <div key={item.num} className="flex items-start gap-4 p-6 rounded-2xl bg-white hover:bg-green-50 transition-colors border border-gray-100">
                <div className="w-12 h-12 bg-[#2d7a3e] rounded-xl flex items-center justify-center flex-shrink-0 text-white shadow-lg shadow-green-500/30">
                  <span className="text-xl font-bold">{item.num}</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#1e3a5f] mb-2 text-lg">{item.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTATO (RESTAURADO) ================= */}
      <section id="contato" className="py-20 lg:py-24 bg-gradient-to-br from-[#1e3a5f] via-blue-900 to-[#2d7a3e] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Pronto para economizar até 98% na sua conta de energia?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Agende uma visita técnica gratuita e descubra como a MATSSA pode transformar a eficiência do seu patrimônio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {/* Card Email */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h4 className="text-white font-bold mb-2">Email</h4>
              <p className="text-blue-100 text-sm break-all">{config.email_contato || 'matssaengenharia@gmail.com'}</p>
            </div>

            {/* Card Telefone */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
              <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <h4 className="text-white font-bold mb-2">Telefone</h4>
              <p className="text-blue-100 text-sm">Atendimento 24h para emergências</p>
            </div>

            {/* Card Endereço */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all">
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h4 className="text-white font-bold mb-2">Endereço</h4>
              <p className="text-blue-100 text-sm">{config.endereco || 'Av. Cel. Costa Araújo, 1617 - Bairro Fátima, Teresina/PI'}</p>
            </div>
          </div>

          <div className="text-center">
            <OrcamentoModal whatsappLink={whatsappLink} emailLink={emailLink} />
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0f172a] text-gray-300 py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img src={logoUrl} alt="Logo" className="h-10 w-auto brightness-0 invert" />
                <div>
                  <span className="text-xl font-bold text-white block">MATSSA</span>
                  <span className="text-xs text-[#2d7a3e] font-semibold block">SOLUÇÕES</span>
                </div>
              </div>
              <p className="text-gray-400 max-w-sm mb-6">Energia que economiza e valoriza. Soluções completas em eficiência energética e manutenção elétrica.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contato Rápido</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><span>✉️</span> {config.email_contato || 'matssaengenharia@gmail.com'}</li>
                <li className="flex items-center gap-3"><span>📞</span> Atendimento 24h para emergências</li>
                <li className="flex items-center gap-3"><span>🌐</span> matssa.com.br</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Localização</h4>
              <p className="text-sm text-gray-400 mb-2">{config.endereco || 'Av. Cel. Costa Araújo, 1617 - Bairro Fátima, Teresina/PI'}</p>
              <p className="text-xs text-gray-500">CNPJ: {config.cnpj || '44.286.191/0001-75'}</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} MATSSA Soluções. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp */}
      <a 
        href={whatsappLink}
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </main>
  )
}