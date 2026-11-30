import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-matssa.webp" alt="MATSSA Soluções Sustentáveis" width={200} height={80} className="h-16 w-auto mb-10" />
      <p className="text-matssa-verde-escuro font-bold tracking-widest uppercase text-sm mb-3">Erro 404</p>
      <h1 className="text-3xl md:text-4xl font-bold text-matssa-azul mb-4">Página não encontrada</h1>
      <p className="text-gray-600 mb-8 max-w-md">O endereço pode ter mudado ou não existir mais.</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/" className="bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-8 py-3 rounded-full font-semibold">Ir para o início</Link>
        <Link href="/#servicos" className="border-2 border-matssa-verde text-matssa-verde-escuro hover:bg-matssa-verde-claro px-8 py-3 rounded-full font-semibold">Ver serviços</Link>
      </div>
    </main>
  )
}
