import type { SupabaseClient } from '@supabase/supabase-js'
import { montarTextos, type LinhaTexto } from './conteudo'
import { montarContato } from './contato'

// Textos e contatos usados por todas as páginas públicas
export async function carregarTextosEContato(supabase: SupabaseClient) {
  const [{ data: textosData }, { data: configData }] = await Promise.all([
    supabase.from('secao_textos').select('secao, chave, valor'),
    supabase.from('config_empresa').select('chave, valor'),
  ])
  return {
    textos: montarTextos(textosData as LinhaTexto[]),
    contato: montarContato(Object.fromEntries((configData ?? []).map((i) => [i.chave, i.valor]))),
  }
}
