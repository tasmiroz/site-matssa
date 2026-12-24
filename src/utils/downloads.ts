// Arquivos da página Downloads. Para incluir outro, coloque o PDF e a capa em
// public/downloads e acrescente um item nesta lista.
export type ArquivoDownload = {
  titulo: string
  descricao: string
  arquivo: string
  nomeAoBaixar: string
  detalhes: string
  capa: string
}

export const DOWNLOADS: ArquivoDownload[] = [
  {
    titulo: 'Portfólio MATSSA',
    descricao: 'Conheça nossa equipe, os serviços, as obras realizadas e os clientes que já atendemos.',
    arquivo: '/downloads/portfolio-matssa.pdf',
    nomeAoBaixar: 'Portfolio-MATSSA.pdf',
    detalhes: 'PDF, 16 páginas, 5,5 MB',
    capa: '/downloads/capa-portfolio.webp',
  },
]
