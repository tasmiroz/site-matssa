"use client";
import { useState } from "react";
import { X, Mail, MessageCircle, Send } from "lucide-react";

export default function OrcamentoModal({ whatsappLink, emailLink }: { whatsappLink: string; emailLink: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [contactMethod, setContactMethod] = useState<"whatsapp" | "email" | null>(null);
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    servico: "",
    mensagem: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (contactMethod === "whatsapp") {
      // Abrir WhatsApp com mensagem pré-preenchida
      const mensagem = `Olá! Meu nome é ${formData.nome}. ${formData.mensagem}`;
      const whatsappUrl = `https://wa.me/5586999205088?text=${encodeURIComponent(mensagem)}`;
      window.open(whatsappUrl, "_blank");
    } else if (contactMethod === "email") {
      // Abrir cliente de email
      const assunto = `Solicitação de Orçamento - ${formData.servico}`;
      const corpo = `Nome: ${formData.nome}\nEmail: ${formData.email}\nTelefone: ${formData.telefone}\n\nMensagem:\n${formData.mensagem}`;
      const emailUrl = `mailto:matssaengenharia@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
      window.location.href = emailUrl;
    }
    
    setIsOpen(false);
    setContactMethod(null);
    setFormData({ nome: "", email: "", telefone: "", servico: "", mensagem: "" });
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full sm:w-auto px-8 py-4 bg-white text-[#1e3a5f] rounded-full font-bold hover:bg-green-50 transition-all shadow-xl hover:-translate-y-1"
      >
        Solicitar Orçamento
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={() => { setIsOpen(false); setContactMethod(null); }}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <h3 className="text-2xl font-bold text-[#1e3a5f] mb-2 text-center">Solicitar Orçamento</h3>
        <p className="text-gray-600 text-center mb-6">Preencha seus dados e escolha como deseja ser contactado:</p>

        {!contactMethod ? (
          // Seleção de método de contato
          <div className="space-y-4">
            <button 
              onClick={() => setContactMethod("whatsapp")}
              className="w-full flex items-center gap-4 p-4 bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-xl transition-all group"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="font-bold text-gray-800">WhatsApp</div>
                <div className="text-sm text-gray-600">Resposta rápida e direta</div>
              </div>
            </button>

            <button 
              onClick={() => setContactMethod("email")}
              className="w-full flex items-center gap-4 p-4 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-all group"
            >
              <div className="w-12 h-12 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="font-bold text-gray-800">E-mail</div>
                <div className="text-sm text-gray-600">Receba nossa proposta no seu email</div>
              </div>
            </button>
          </div>
        ) : (
          // Formulário de contato
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <button 
                type="button"
                onClick={() => setContactMethod(null)}
                className="text-[#2d7a3e] hover:underline text-sm"
              >
                ← Voltar
              </button>
              <span className="text-sm text-gray-600">
                Contato via {contactMethod === "whatsapp" ? "WhatsApp" : "E-mail"}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nome completo *</label>
              <input 
                type="text" 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d7a3e] outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {contactMethod === "email" ? "Seu e-mail *" : "Seu e-mail (opcional)"}
              </label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d7a3e] outline-none"
                required={contactMethod === "email"}
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {contactMethod === "whatsapp" ? "WhatsApp *" : "Telefone (opcional)"}
              </label>
              <input 
                type="tel" 
                value={formData.telefone}
                onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d7a3e] outline-none"
                required={contactMethod === "whatsapp"}
                placeholder="(86) 99999-9999"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Serviço de interesse</label>
              <select 
                value={formData.servico}
                onChange={(e) => setFormData({...formData, servico: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d7a3e] outline-none"
              >
                <option value="">Selecione um serviço</option>
                <option value="Subestações e Transformadores">Subestações e Transformadores</option>
                <option value="Instalações Elétricas Prediais">Instalações Elétricas Prediais</option>
                <option value="SPDA - Para-Raios">SPDA - Para-Raios</option>
                <option value="Bombas Hidráulicas">Bombas Hidráulicas</option>
                <option value="Sistemas de Incêndio">Sistemas de Incêndio</option>
                <option value="Energia Solar">Energia Solar</option>
                <option value="Eficiência Energética e Automação">Eficiência Energética e Automação</option>
                <option value="Mobilidade Elétrica">Mobilidade Elétrica</option>
                <option value="Gestão de Energia com BESS">Gestão de Energia com BESS</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem *</label>
              <textarea 
                value={formData.mensagem}
                onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d7a3e] outline-none"
                rows={4}
                required
                placeholder="Descreva sua necessidade..."
              />
            </div>

            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#2d7a3e] hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all"
            >
              <Send className="w-5 h-5" />
              Enviar Solicitação
            </button>
          </form>
        )}
      </div>
    </div>
  );
}