// Lista única de tudo o que é editável no site.
// O painel usa esta lista para montar os formulários e o site usa os mesmos textos-padrão
// quando um campo ainda não foi preenchido no banco (tabela secao_textos).

export type Campo = {
  chave: string
  rotulo: string
  dica?: string
  tipo?: 'linha' | 'texto'
  padrao: string
}

export type Secao = {
  id: string
  titulo: string
  descricao: string
  ancora: string
  campos: Campo[]
}

const diferenciaisPadrao: [string, string][] = [
  ['Redução de Custos', 'Geração solar, BESS e eficiência energética reduzem sua conta em até 98%.'],
  ['Segurança e Conformidade', 'Todos os serviços seguem normas técnicas (NBR 5410, 5419) com laudos.'],
  ['Manutenção Preventiva', 'Planos personalizados que evitam paradas inesperadas e aumentam a vida útil.'],
  ['Gestão Inteligente', 'Correção de reativo, horário de ponta com BESS e redução de demanda.'],
  ['Valorização do Imóvel', 'Condomínios com eficiência energética se destacam no mercado.'],
  ['Laudos e Documentação', 'Emissão de laudos técnicos completos para subestações, SPDA e mais.'],
]

export const SECOES: Secao[] = [
  {
    id: 'hero',
    titulo: 'Topo da página',
    descricao: 'A primeira tela que o visitante vê, com o título principal e os botões.',
    ancora: 'inicio',
    campos: [
      { chave: 'tag', rotulo: 'Etiqueta acima do título', dica: 'Frase curta dentro do balão, por cima do título principal.', padrao: 'Soluções completas para condomínios, empresas e indústrias' },
      { chave: 'titulo', rotulo: 'Título principal', padrao: 'Energia que economiza e valoriza' },
      { chave: 'subtitulo', rotulo: 'Texto abaixo do título', tipo: 'texto', padrao: 'Manutenção elétrica, eficiência energética e gestão inteligente para o seu patrimônio.' },
      { chave: 'economia_numero', rotulo: 'Número de economia', dica: 'Só o número, sem o símbolo %. Ex.: 98', padrao: '98' },
      { chave: 'economia_texto', rotulo: 'Texto ao lado do número', padrao: 'de economia na conta de energia' },
      { chave: 'botao_orcamento', rotulo: 'Texto do botão de orçamento', padrao: 'Solicitar Orçamento' },
      { chave: 'botao_servicos', rotulo: 'Texto do botão de serviços', padrao: 'Conhecer Serviços' },
    ],
  },
  {
    id: 'servicos',
    titulo: 'Serviços (títulos da seção)',
    descricao: 'Os títulos acima dos cartões de serviço. Os serviços em si ficam na aba "Serviços".',
    ancora: 'servicos',
    campos: [
      { chave: 'titulo_pequeno', rotulo: 'Título pequeno (verde, em maiúsculas)', padrao: 'Nossas Soluções' },
      { chave: 'titulo_principal', rotulo: 'Título da seção', padrao: 'Serviços Especializados' },
      { chave: 'subtitulo', rotulo: 'Texto abaixo do título', padrao: 'Qualidade e conformidade técnica em cada projeto.' },
    ],
  },
  {
    id: 'sobre',
    titulo: 'Sobre a MATSSA',
    descricao: 'História, missão, visão e valores da empresa.',
    ancora: 'sobre',
    campos: [
      { chave: 'titulo_secao', rotulo: 'Título pequeno (verde, em maiúsculas)', padrao: 'Sobre a MATSSA' },
      { chave: 'subtitulo_secao', rotulo: 'Título da seção', padrao: 'Conheça nossa história e valores' },
      { chave: 'historia_titulo', rotulo: 'Cartão 1 - título', padrao: 'Nossa História' },
      { chave: 'historia_texto', rotulo: 'Cartão 1 - texto', tipo: 'texto', padrao: 'A MATSSA nasceu da paixão por energia eficiente e sustentável, tornando-se referência no mercado.' },
      { chave: 'missao_titulo', rotulo: 'Cartão 2 - título', padrao: 'Missão' },
      { chave: 'missao_texto', rotulo: 'Cartão 2 - texto', tipo: 'texto', padrao: 'Proporcionar soluções energéticas sustentáveis com excelência técnica e atendimento de qualidade.' },
      { chave: 'visao_titulo', rotulo: 'Cartão 3 - título', padrao: 'Visão' },
      { chave: 'visao_texto', rotulo: 'Cartão 3 - texto', tipo: 'texto', padrao: 'Ser líder em eficiência energética e manutenção elétrica, destacando-se pela inovação.' },
      { chave: 'valores_titulo', rotulo: 'Cartão 4 - título', padrao: 'Valores' },
      { chave: 'valores_texto', rotulo: 'Cartão 4 - texto', tipo: 'texto', padrao: 'Comprometimento, inovação, sustentabilidade, ética e foco total no cliente.' },
    ],
  },
  {
    id: 'empresas',
    titulo: 'Empresas parceiras (título)',
    descricao: 'Título acima dos logos dos clientes. As empresas em si ficam na aba "Empresas".',
    ancora: 'sobre',
    campos: [
      { chave: 'titulo', rotulo: 'Título da seção', padrao: 'Empresas que Confiam em Nós' },
    ],
  },
  {
    id: 'diferenciais',
    titulo: 'Diferenciais',
    descricao: 'Os 6 motivos para escolher a MATSSA.',
    ancora: 'diferenciais',
    campos: [
      { chave: 'titulo_pequeno', rotulo: 'Título pequeno (verde, em maiúsculas)', padrao: 'Por que a MATSSA?' },
      { chave: 'titulo_principal', rotulo: 'Título da seção', padrao: 'Vantagens que fazem a diferença' },
      ...diferenciaisPadrao.flatMap(([titulo, texto], i): Campo[] => [
        { chave: `item${i + 1}_titulo`, rotulo: `Diferencial ${i + 1} - título`, padrao: titulo },
        { chave: `item${i + 1}_texto`, rotulo: `Diferencial ${i + 1} - texto`, tipo: 'texto', padrao: texto },
      ]),
    ],
  },
  {
    id: 'contato',
    titulo: 'Contato (chamada final)',
    descricao: 'A faixa colorida no fim da página. Email, telefone e endereço ficam na aba "Contatos".',
    ancora: 'contato',
    campos: [
      { chave: 'titulo', rotulo: 'Título', padrao: 'Pronto para economizar até 98% na sua conta de energia?' },
      { chave: 'subtitulo', rotulo: 'Texto abaixo do título', tipo: 'texto', padrao: 'Agende uma visita técnica gratuita e descubra como a MATSSA pode transformar a eficiência do seu patrimônio.' },
      { chave: 'telefone_texto', rotulo: 'Frase no cartão do telefone', padrao: 'Atendimento 24h para emergências' },
    ],
  },
  {
    id: 'rodape',
    titulo: 'Rodapé',
    descricao: 'A parte escura no fim de todas as páginas.',
    ancora: 'contato',
    campos: [
      { chave: 'texto', rotulo: 'Frase abaixo do logo', tipo: 'texto', padrao: 'Energia que economiza e valoriza. Soluções completas em eficiência energética e manutenção elétrica.' },
    ],
  },
]

export const NUM_DIFERENCIAIS = diferenciaisPadrao.length

export type LinhaTexto = { id?: number; secao: string; chave: string; valor: string | null }

const chaveDe = (secao: string, chave: string) => `${secao}_${chave}`

// Junta o que está no banco com os textos-padrão. Campo vazio = usa o padrão.
export function montarTextos(linhas: LinhaTexto[] | null | undefined): Record<string, string> {
  const doBanco = new Map((linhas ?? []).map((l) => [chaveDe(l.secao, l.chave), (l.valor ?? '').trim()]))
  const textos: Record<string, string> = {}
  for (const s of SECOES) {
    for (const c of s.campos) {
      const k = chaveDe(s.id, c.chave)
      textos[k] = doBanco.get(k) || c.padrao
    }
  }
  return textos
}

export function infoCampo(secao: string, chave: string): { rotulo: string; multilinha: boolean } {
  const s = SECOES.find((x) => x.id === secao)
  const c = s?.campos.find((x) => x.chave === chave)
  return { rotulo: c ? `${s!.titulo} › ${c.rotulo}` : chave, multilinha: c?.tipo === 'texto' }
}

// ---------- Contatos (tabela config_empresa) ----------

export type CampoConfig = { chave: string; rotulo: string; dica?: string; tipo?: 'texto' | 'numero'; placeholder?: string }

export const CAMPOS_CONTATO: CampoConfig[] = [
  { chave: 'whatsapp', rotulo: 'WhatsApp / telefone', tipo: 'numero', dica: 'Com 55 e DDD, só números. É usado no botão do WhatsApp, no formulário de orçamento e no rodapé.', placeholder: '5586999999999' },
  { chave: 'email_contato', rotulo: 'Email de contato', placeholder: 'contato@matssa.com.br' },
  { chave: 'endereco', rotulo: 'Endereço', placeholder: 'Rua, número - Bairro, Cidade/UF' },
  { chave: 'cnpj', rotulo: 'CNPJ', placeholder: '00.000.000/0000-00' },
  { chave: 'instagram', rotulo: 'Instagram (opcional)', dica: 'Endereço completo do perfil. Se ficar vazio, o ícone não aparece.', placeholder: 'https://instagram.com/matssa' },
]
