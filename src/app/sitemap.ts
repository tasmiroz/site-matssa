import type { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'

const BASE = 'https://www.matssa.com.br'

// Lista as páginas públicas para o Google, incluindo cada serviço ativo
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
  const { data: servicos } = await supabase.from('servicos').select('id').eq('ativo', true)

  return [
    { url: BASE, changeFrequency: 'monthly', priority: 1 },
    ...(servicos ?? []).map((s) => ({ url: `${BASE}/servico/${s.id}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${BASE}/downloads`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/acompanhamento`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}

export const revalidate = 86400
