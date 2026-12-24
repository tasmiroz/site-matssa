// Seções de lista da página de cada serviço (colunas de texto na tabela "servicos").
// No painel é um item por linha. Seção vazia não aparece no site.
export const SECOES_SERVICO = [
  { chave: 'itens', titulo: 'O que fazemos', dica: 'Trabalhos incluídos neste serviço.' },
  { chave: 'sinais', titulo: 'Quando chamar a MATSSA', dica: 'Situações que o cliente reconhece (ex.: "O disjuntor desarma com frequência").' },
  { chave: 'entregas', titulo: 'O que você recebe', dica: 'O que fica com o cliente no fim (ex.: "Laudo técnico com ART").' },
  { chave: 'etapas', titulo: 'Como funciona', dica: 'Passo a passo do atendimento, na ordem.' },
] as const

export type ChaveSecao = (typeof SECOES_SERVICO)[number]['chave']

export const linhas = (texto: string | null | undefined): string[] =>
  (texto ?? '').split('\n').map((l) => l.replace(/^\s*[-•]\s*/, '').trim()).filter(Boolean)
