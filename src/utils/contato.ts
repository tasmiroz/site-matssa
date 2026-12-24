// Contatos da empresa: valores do painel (tabela config_empresa) com estes de reserva
export const CONTATO_PADRAO = {
  whatsapp: "5586999205088",
  escritorio: "",
  email: "matssaengenharia@gmail.com",
  endereco: "Av. Cel. Costa Araújo, 1617 - Bairro Fátima, Teresina/PI",
  cnpj: "44.286.191/0001-75",
  instagram: "",
};

export type Contato = typeof CONTATO_PADRAO;

export function montarContato(config: Record<string, string | undefined>): Contato {
  const whatsapp = (config.whatsapp || "").replace(/\D/g, "") || CONTATO_PADRAO.whatsapp;
  return {
    whatsapp,
    escritorio: (config.telefone_escritorio || "").replace(/\D/g, ""),
    email: config.email_contato || CONTATO_PADRAO.email,
    endereco: config.endereco || CONTATO_PADRAO.endereco,
    cnpj: config.cnpj || CONTATO_PADRAO.cnpj,
    instagram: /^https?:\/\//.test(config.instagram || "") ? config.instagram! : "",
  };
}

// "5586999205088" -> "(86) 99920-5088"
export function formatarTelefone(numero: string): string {
  const d = numero.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return numero;
}

export const linkLigar = (numero: string) => `tel:+${numero}`;

export const linkWhatsapp = (numero: string, texto?: string) =>
  `https://wa.me/${numero}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;
