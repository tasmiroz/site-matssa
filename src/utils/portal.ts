// Portal do Cliente: fica no sistema de gestão (outro projeto Supabase).
// URL e chave pública (anon) do sistema: são as mesmas que o próprio sistema
// já entrega no navegador; não dão acesso a nada sem login.
export const PORTAL_URL = 'https://meu-sistema-matssa.vercel.app/cliente'
export const SISTEMA_SUPABASE_URL = 'https://ebgimanyxvnnjexyante.supabase.co'
export const SISTEMA_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImViZ2ltYW55eHZubmpleHlhbnRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzOTIyNTQsImV4cCI6MjA5NDk2ODI1NH0.qbC9RrBpwQaAPp7DhnEGtLmLxsdXqA2eYNZgadx2TTI'

const DOMINIO_LOGIN_CNPJ = 'portal-cliente.matssa.com.br'

// O que foi digitado: email, CNPJ/CPF (vira o login interno do portal) ou inválido
export function tipoDoLogin(entrada: string): { tipo: 'email'; email: string } | { tipo: 'cnpj'; email: string } | null {
  const t = entrada.trim()
  if (t.includes('@')) return /^\S+@\S+\.\S+$/.test(t) ? { tipo: 'email', email: t.toLowerCase() } : null
  const n = t.replace(/\D/g, '')
  return n.length === 11 || n.length === 14 ? { tipo: 'cnpj', email: `${n}@${DOMINIO_LOGIN_CNPJ}` } : null
}

// Abre o portal já logado: a sessão vai no fragmento (#), que não é enviado a servidor nenhum
export function urlPortalComSessao(access_token: string, refresh_token: string) {
  return `${PORTAL_URL}#${new URLSearchParams({ access_token, refresh_token }).toString()}`
}
