import type { SupabaseClient } from '@supabase/supabase-js'

// Grava um valor e confirma que o banco realmente aceitou.
// (Quando a permissão é negada pelo RLS, o Supabase não dá erro: só não altera nenhuma linha.)
async function gravar(
  sb: SupabaseClient,
  tabela: 'secao_textos' | 'config_empresa',
  filtro: Record<string, string>,
  valor: string,
  extrasNoInsert: Record<string, string> = {}
): Promise<string | null> {
  let consulta = sb.from(tabela).select('id')
  for (const [k, v] of Object.entries(filtro)) consulta = consulta.eq(k, v)
  const { data: existentes, error: erroBusca } = await consulta.limit(1)
  if (erroBusca) return erroBusca.message

  if (existentes && existentes.length > 0) {
    const { data, error } = await sb.from(tabela).update({ valor }).eq('id', existentes[0].id).select('id')
    if (error) return error.message
    if (!data || data.length === 0) return 'Sem permissão para salvar. Entre novamente no painel.'
    return null
  }

  const { data, error } = await sb.from(tabela).insert({ ...filtro, ...extrasNoInsert, valor }).select('id')
  if (error) return error.message
  if (!data || data.length === 0) return 'Sem permissão para salvar. Entre novamente no painel.'
  return null
}

export const salvarTexto = (sb: SupabaseClient, secao: string, chave: string, valor: string) =>
  gravar(sb, 'secao_textos', { secao, chave }, valor)

export const salvarConfig = (sb: SupabaseClient, chave: string, valor: string) =>
  gravar(sb, 'config_empresa', { chave }, valor, { tipo: 'texto' })

const SEM_PERMISSAO = 'Sem permissão para salvar. Entre novamente no painel.'

// Atualiza/insere/apaga uma linha e confirma que o banco realmente fez a alteração
export async function atualizarLinha(sb: SupabaseClient, tabela: string, id: number, dados: Record<string, unknown>): Promise<string | null> {
  const { data, error } = await sb.from(tabela).update(dados).eq('id', id).select('id')
  if (error) return mensagemErro(error.message)
  return data && data.length ? null : SEM_PERMISSAO
}

export async function inserirLinha(sb: SupabaseClient, tabela: string, dados: Record<string, unknown>): Promise<string | null> {
  const { data, error } = await sb.from(tabela).insert(dados).select('id')
  if (error) return mensagemErro(error.message)
  return data && data.length ? null : SEM_PERMISSAO
}

export async function apagarLinha(sb: SupabaseClient, tabela: string, id: number): Promise<string | null> {
  const { data, error } = await sb.from(tabela).delete().eq('id', id).select('id')
  if (error) return mensagemErro(error.message)
  return data && data.length ? null : SEM_PERMISSAO
}

// Grava a nova ordem (1, 2, 3...) só nas linhas que mudaram de posição
export async function salvarOrdem(sb: SupabaseClient, tabela: string, linhas: { id: number; ordem: number }[]): Promise<string | null> {
  for (const [i, l] of linhas.entries()) {
    if (l.ordem === i + 1) continue
    const erro = await atualizarLinha(sb, tabela, l.id, { ordem: i + 1 })
    if (erro) return erro
  }
  return null
}

// Mensagem amigável para erros comuns
export function mensagemErro(erro: string): string {
  if (/row-level security|permission|42501/i.test(erro)) return 'Sem permissão para salvar. Entre novamente no painel.'
  if (/fetch|network/i.test(erro)) return 'Sem conexão com a internet. Tente de novo.'
  return erro
}
