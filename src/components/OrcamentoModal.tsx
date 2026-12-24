"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Mail, MessageCircle, Send } from "lucide-react";
import { linkWhatsapp } from "@/utils/contato";

type Props = {
  whatsapp: string;
  email: string;
  servicos: string[];
  servicoInicial?: string;
  variante?: "claro" | "verde";
  texto?: string;
};

const vazio = { nome: "", email: "", telefone: "", servico: "", mensagem: "" };

export default function OrcamentoModal({ whatsapp, email, servicos, servicoInicial = "", variante = "claro", texto = "Solicitar Orçamento" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [contactMethod, setContactMethod] = useState<"whatsapp" | "email" | null>(null);
  const [formData, setFormData] = useState({ ...vazio, servico: servicoInicial });

  const fechar = () => {
    setIsOpen(false);
    setContactMethod(null);
  };

  // Fecha com a tecla Esc
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (contactMethod === "whatsapp") {
      const linhas = [
        `Olá! Meu nome é ${formData.nome}.`,
        formData.servico && `Tenho interesse em: ${formData.servico}.`,
        formData.mensagem,
      ].filter(Boolean);
      window.open(linkWhatsapp(whatsapp, linhas.join("\n")), "_blank", "noopener,noreferrer");
    } else if (contactMethod === "email") {
      const assunto = `Solicitação de Orçamento${formData.servico ? ` - ${formData.servico}` : ""}`;
      const corpo = `Nome: ${formData.nome}\nEmail: ${formData.email}\nTelefone: ${formData.telefone}\nServiço: ${formData.servico || "-"}\n\nMensagem:\n${formData.mensagem}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    }

    fechar();
    setFormData({ ...vazio, servico: servicoInicial });
  };

  const botaoClasse =
    variante === "verde"
      ? "bg-matssa-verde hover:bg-[#a9d06c] text-matssa-noite"
      : "bg-white hover:bg-matssa-verde-claro text-matssa-azul";

  const inputClasse = "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none";

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`w-full sm:w-auto px-8 py-4 rounded-full font-bold transition-all shadow-xl hover:-translate-y-1 ${botaoClasse}`}
      >
        {texto}
      </button>

      {/* Portal: renderiza no <body> para ficar por cima do menu fixo */}
      {isOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm text-left" onClick={fechar}>
          <div role="dialog" aria-modal="true" aria-labelledby="orcamento-titulo" className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button onClick={fechar} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Fechar">
              <X className="w-5 h-5 text-gray-500" />
            </button>

            <h3 id="orcamento-titulo" className="text-2xl font-bold text-matssa-azul mb-2 text-center">Solicitar Orçamento</h3>
            <p className="text-gray-600 text-center mb-6">Preencha seus dados e escolha como deseja ser contactado:</p>

            {!contactMethod ? (
              <div className="space-y-4">
                <button
                  onClick={() => setContactMethod("whatsapp")}
                  className="w-full flex items-center gap-4 p-4 bg-matssa-verde-claro hover:bg-[#e2f0d0] border-2 border-matssa-verde/50 rounded-xl transition-all group"
                >
                  <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">WhatsApp</div>
                    <div className="text-sm text-gray-600">Resposta rápida e direta</div>
                  </div>
                </button>

                <button
                  onClick={() => setContactMethod("email")}
                  className="w-full flex items-center gap-4 p-4 bg-blue-50 hover:bg-blue-100 border-2 border-matssa-azul/30 rounded-xl transition-all group"
                >
                  <div className="w-12 h-12 bg-matssa-azul rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800">E-mail</div>
                    <div className="text-sm text-gray-600">Receba nossa proposta no seu email</div>
                  </div>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <button type="button" onClick={() => setContactMethod(null)} className="text-matssa-verde-escuro hover:underline text-sm">
                    ← Voltar
                  </button>
                  <span className="text-sm text-gray-600">
                    Contato via {contactMethod === "whatsapp" ? "WhatsApp" : "E-mail"}
                  </span>
                </div>

                <div>
                  <label htmlFor="orc-nome" className="block text-sm font-medium text-gray-700 mb-1">Nome completo *</label>
                  <input id="orc-nome" type="text" autoComplete="name" value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} className={inputClasse} required />
                </div>

                <div>
                  <label htmlFor="orc-email" className="block text-sm font-medium text-gray-700 mb-1">
                    {contactMethod === "email" ? "Seu e-mail *" : "Seu e-mail (opcional)"}
                  </label>
                  <input id="orc-email" type="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClasse} required={contactMethod === "email"} placeholder="seu@email.com" />
                </div>

                <div>
                  <label htmlFor="orc-tel" className="block text-sm font-medium text-gray-700 mb-1">
                    {contactMethod === "whatsapp" ? "WhatsApp *" : "Telefone (opcional)"}
                  </label>
                  <input id="orc-tel" type="tel" autoComplete="tel" value={formData.telefone} onChange={(e) => setFormData({ ...formData, telefone: e.target.value })} className={inputClasse} required={contactMethod === "whatsapp"} placeholder="(86) 99999-9999" />
                </div>

                <div>
                  <label htmlFor="orc-servico" className="block text-sm font-medium text-gray-700 mb-1">Serviço de interesse</label>
                  <select id="orc-servico" value={formData.servico} onChange={(e) => setFormData({ ...formData, servico: e.target.value })} className={inputClasse}>
                    <option value="">Selecione um serviço</option>
                    {servicos.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="orc-msg" className="block text-sm font-medium text-gray-700 mb-1">Mensagem *</label>
                  <textarea id="orc-msg" value={formData.mensagem} onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })} className={inputClasse} rows={4} required placeholder="Descreva sua necessidade..." />
                </div>

                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white font-bold py-3 rounded-lg transition-all">
                  <Send className="w-5 h-5" />
                  Enviar Solicitação
                </button>
                <p className="text-center text-sm text-gray-600">Respondemos em até 1 dia útil.</p>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
