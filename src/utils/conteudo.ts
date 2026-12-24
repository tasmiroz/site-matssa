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
  ['Equipes Próprias', 'Quem faz o serviço é a equipe da MATSSA. Você sabe quem entra no seu prédio e quem responde pelo trabalho.'],
  ['Excelente Pós-Venda', 'Não sumimos depois da entrega: continuamos disponíveis para tirar dúvidas, ajustar e dar manutenção.'],
  ['Sede Própria', 'Temos endereço e estrutura própria em Teresina. Você sabe onde nos encontrar.'],
  ['Obra Acompanhada', 'Clientes com acesso veem o andamento da obra aqui no site, sem precisar ligar para perguntar.'],
  ['Laudos com ART', 'Laudos técnicos emitidos com ART, o documento que identifica o profissional responsável.'],
  ['Segurança e Normas', 'Trabalhamos conforme as normas técnicas, como a NBR 5410 (instalações elétricas) e a NBR 5419 (para-raios).'],
]

export const SECOES: Secao[] = [
  {
    id: 'hero',
    titulo: 'Topo da página',
    descricao: 'A primeira tela que o visitante vê, com o título principal e os botões.',
    ancora: 'inicio',
    campos: [
      { chave: 'tag', rotulo: 'Etiqueta acima do título', dica: 'Frase curta dentro do balão, por cima do título principal.', padrao: 'Soluções completas para condomínios, empresas e indústrias' },
      { chave: 'titulo', rotulo: 'Título principal', padrao: 'Engenharia elétrica com equipe própria e pós-venda de verdade' },
      { chave: 'subtitulo', rotulo: 'Texto abaixo do título', tipo: 'texto', padrao: 'Projeto, instalação, manutenção e laudos para condomínios, empresas e indústrias, com quem continua ao seu lado depois da entrega.' },
      { chave: 'destaque1_titulo', rotulo: 'Destaque 1 - título', padrao: 'Equipes próprias' },
      { chave: 'destaque1_texto', rotulo: 'Destaque 1 - texto', padrao: 'Profissionais da MATSSA em cada obra' },
      { chave: 'destaque2_titulo', rotulo: 'Destaque 2 - título', padrao: 'Excelente pós-venda' },
      { chave: 'destaque2_texto', rotulo: 'Destaque 2 - texto', padrao: 'Suporte que continua depois da entrega' },
      { chave: 'destaque3_titulo', rotulo: 'Destaque 3 - título', padrao: 'Sede própria' },
      { chave: 'destaque3_texto', rotulo: 'Destaque 3 - texto', padrao: 'Estrutura própria em Teresina/PI' },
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
      { chave: 'historia_texto', rotulo: 'Cartão 1 - texto', tipo: 'texto', padrao: 'A MATSSA Soluções Sustentáveis nasceu em Teresina para cuidar da energia de condomínios, empresas e indústrias. Hoje trabalhamos com equipes próprias e sede própria, onde projetamos, fabricamos quadros elétricos e damos suporte aos nossos clientes.' },
      { chave: 'missao_titulo', rotulo: 'Cartão 2 - título', padrao: 'Missão' },
      { chave: 'missao_texto', rotulo: 'Cartão 2 - texto', tipo: 'texto', padrao: 'Entregar soluções elétricas e de energia seguras e sustentáveis, executadas por equipes próprias, e acompanhar cada cliente também depois da entrega.' },
      { chave: 'visao_titulo', rotulo: 'Cartão 3 - título', padrao: 'Visão' },
      { chave: 'visao_texto', rotulo: 'Cartão 3 - texto', tipo: 'texto', padrao: 'Ser a empresa de engenharia elétrica em que o Piauí mais confia, reconhecida pela qualidade técnica e pelo melhor pós-venda.' },
      { chave: 'valores_titulo', rotulo: 'Cartão 4 - título', padrao: 'Valores' },
      { chave: 'valores_texto', rotulo: 'Cartão 4 - texto', tipo: 'texto', padrao: 'Compromisso com o cliente do orçamento ao pós-venda. Segurança em primeiro lugar. Qualidade técnica. Ética e transparência. Respeito e valorização da nossa equipe. Sustentabilidade.' },
    ],
  },
  {
    id: 'empresas',
    titulo: 'Empresas parceiras (título)',
    descricao: 'Título acima dos logos dos clientes. As empresas em si ficam na aba "Empresas".',
    ancora: 'sobre',
    campos: [
      { chave: 'titulo', rotulo: 'Título da seção', padrao: 'Quem já atendemos' },
      { chave: 'final', rotulo: 'Último cartão da lista', dica: 'Aparece depois do último cliente.', padrao: 'Entre outros' },
    ],
  },
  {
    id: 'diferenciais',
    titulo: 'Diferenciais',
    descricao: 'Os 6 motivos para escolher a MATSSA.',
    ancora: 'diferenciais',
    campos: [
      { chave: 'titulo_pequeno', rotulo: 'Título pequeno (verde, em maiúsculas)', padrao: 'Por que a MATSSA?' },
      { chave: 'titulo_principal', rotulo: 'Título da seção', padrao: 'O que você pode esperar de nós' },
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
      { chave: 'titulo', rotulo: 'Título', padrao: 'Quer uma empresa que continua com você depois da obra?' },
      { chave: 'subtitulo', rotulo: 'Texto abaixo do título', tipo: 'texto', padrao: 'Peça seu orçamento ou agende uma visita técnica gratuita. Respondemos em até 1 dia útil.' },
      { chave: 'telefone_texto', rotulo: 'Frase no cartão do telefone', padrao: 'Atendimento 24h para emergências' },
    ],
  },
  {
    id: 'rodape',
    titulo: 'Rodapé',
    descricao: 'A parte escura no fim de todas as páginas.',
    ancora: 'contato',
    campos: [
      { chave: 'texto', rotulo: 'Frase abaixo do logo', tipo: 'texto', padrao: 'Engenharia elétrica e energia sustentável, com equipes próprias, sede própria e pós-venda de verdade.' },
      { chave: 'responsavel', rotulo: 'Responsável técnico', dica: 'Nome, registro no CREA e RNP.', padrao: 'Responsável técnico: Eng. Eletricista Marlony Tasmiro · CREA-PI 34190 · RNP 1918073090' },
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
  { chave: 'telefone_escritorio', rotulo: 'Telefone do escritório (opcional)', tipo: 'numero', dica: 'Com 55 e DDD, só números. Aparece na seção de contato e no rodapé. Se ficar vazio, não aparece.', placeholder: '5586999999999' },
  { chave: 'email_contato', rotulo: 'Email de contato', placeholder: 'contato@matssa.com.br' },
  { chave: 'endereco', rotulo: 'Endereço', placeholder: 'Rua, número - Bairro, Cidade/UF' },
  { chave: 'cnpj', rotulo: 'CNPJ', placeholder: '00.000.000/0000-00' },
  { chave: 'instagram', rotulo: 'Instagram (opcional)', dica: 'Endereço completo do perfil. Se ficar vazio, o ícone não aparece.', placeholder: 'https://instagram.com/matssa' },
]
