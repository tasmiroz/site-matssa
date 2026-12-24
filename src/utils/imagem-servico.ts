// Fotos ilustrativas (Unsplash, licença livre para uso comercial: https://unsplash.com/license).
// Só aparecem enquanto o serviço não tem foto própria enviada pelo painel.
export type Ilustrativa = { src: string; autor: string }

const foto = (arquivo: string, autor: string): Ilustrativa => ({ src: `/ilustrativas/${arquivo}.webp`, autor })

// A primeira regra que combina com o título vale (mesma ordem dos ícones)
const regras: [RegExp, Ilustrativa][] = [
  [/projeto|\bbim\b/i, foto('projetos', 'thisisengineering')],
  [/laudo/i, foto('laudos', 'bulava92')],
  [/quadro|pain[eé]is/i, foto('quadros', 'raymond36')],
  [/spda|para-?raio/i, foto('spda', 'smcauliffe')],
  [/bomba|hidr/i, foto('bombas', 'sigmund')],
  [/inc[eê]ndio/i, foto('incendio', 'valentinlacoste')],
  [/solar|fotovolt/i, foto('solar', 'logvisuals')],
  [/efici[eê]ncia|automa/i, foto('eficiencia', 'kate_sade')],
  [/mobilidade|ve[ií]culo/i, foto('mobilidade', 'achrislive')],
  [/bess|bateria|armazen/i, foto('bess', 'sungrowemea')],
  [/instala/i, foto('instalacoes', 'toolmash')],
]

export const imagemIlustrativa = (titulo: string): Ilustrativa | null =>
  regras.find(([re]) => re.test(titulo))?.[1] ?? null
