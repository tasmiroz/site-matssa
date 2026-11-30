"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useParams, useRouter } from "next/navigation";
import { Plus, Trash2, Save, ArrowLeft, ImageIcon, MessageSquare } from "lucide-react";

export default function ServicoAdminPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = createClient();
  
  const [loading, setLoading] = useState(true);
  const [servico, setServico] = useState<any>(null);
  const [imagens, setImagens] = useState<any[]>([]);
  const [faq, setFaq] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"imagens" | "faq">("imagens");
  
  // Forms
  const [showImgForm, setShowImgForm] = useState(false);
  const [imgForm, setImgForm] = useState({ imagem_url: "", legenda: "", ordem: 0 });
  
  const [showFaqForm, setShowFaqForm] = useState(false);
  const [faqForm, setFaqForm] = useState({ pergunta: "", resposta: "", ordem: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // CORREÇÃO: Garantir que o ID seja um número inteiro
    const id = params.id ? Number(params.id) : null;
    console.log("🔍 Tentando buscar serviço com ID:", id);
    
    if (!id) {
      console.error("❌ ID do serviço é inválido ou não foi passado na URL");
      setLoading(false);
      return;
    }

    const { data: servicoData, error: servicoError } = await supabase
      .from("servicos")
      .select("*")
      .eq("id", id)
      .single();

    if (servicoError) {
      console.error("Erro ao buscar serviço:", servicoError);
    } else {
      console.log("✅ Serviço encontrado:", servicoData);
      setServico(servicoData);
    }

    const { data: imagensData } = await supabase
      .from("servico_imagens")
      .select("*")
      .eq("servico_id", id)
      .order("ordem");
      
    if (imagensData) setImagens(imagensData);

    const { data: faqData } = await supabase
      .from("servico_faq")
      .select("*")
      .eq("servico_id", id)
      .order("ordem");
      
    if (faqData) setFaq(faqData);

    setLoading(false);
  };

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = params.id ? Number(params.id) : null;
    await supabase.from("servico_imagens").insert([{ ...imgForm, servico_id: id }]);
    setShowImgForm(false);
    setImgForm({ imagem_url: "", legenda: "", ordem: 0 });
    fetchData();
  };

  const handleDeleteImage = async (id: number) => {
    if (confirm("Excluir esta imagem?")) {
      await supabase.from("servico_imagens").delete().eq("id", id);
      fetchData();
    }
  };

  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = params.id ? Number(params.id) : null;
    await supabase.from("servico_faq").insert([{ ...faqForm, servico_id: id }]);
    setShowFaqForm(false);
    setFaqForm({ pergunta: "", resposta: "", ordem: 0 });
    fetchData();
  };

  const handleDeleteFaq = async (id: number) => {
    if (confirm("Excluir esta pergunta?")) {
      await supabase.from("servico_faq").delete().eq("id", id);
      fetchData();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Carregando...</div>;
  
  if (!servico) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Serviço não encontrado</h2>
        <p className="text-gray-600 mb-6">O ID passado na URL é: <strong>{String(params.id)}</strong></p>
        <button 
          onClick={() => router.push("/admin")} 
          className="flex items-center gap-2 bg-matssa-azul text-white px-6 py-3 rounded-lg hover:bg-matssa-azul-escuro"
        >
          <ArrowLeft className="w-5 h-5" /> Voltar ao Painel
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-matssa-azul text-white p-4">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button onClick={() => router.push("/admin")} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">{servico.titulo}</h1>
            <p className="text-sm text-gray-300">Gerenciar Imagens e FAQ</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab("imagens")}
            className={`flex items-center gap-2 px-4 py-3 font-semibold ${activeTab === "imagens" ? "text-matssa-verde-escuro border-b-2 border-matssa-verde" : "text-gray-600"}`}
          >
            <ImageIcon className="w-5 h-5" /> Imagens ({imagens.length})
          </button>
          <button 
            onClick={() => setActiveTab("faq")}
            className={`flex items-center gap-2 px-4 py-3 font-semibold ${activeTab === "faq" ? "text-matssa-verde-escuro border-b-2 border-matssa-verde" : "text-gray-600"}`}
          >
            <MessageSquare className="w-5 h-5" /> FAQ ({faq.length})
          </button>
        </div>

        {activeTab === "imagens" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-matssa-azul">Imagens do Serviço</h2>
              <button onClick={() => setShowImgForm(true)} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover">
                <Plus className="w-4 h-4" /> Adicionar Imagem
              </button>
            </div>

            {showImgForm && (
              <form onSubmit={handleAddImage} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
                <h3 className="font-bold text-matssa-azul">Nova Imagem</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem</label>
                  <input type="text" value={imgForm.imagem_url} onChange={(e) => setImgForm({...imgForm, imagem_url: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" placeholder="https://exemplo.com/imagem.jpg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Legenda</label>
                  <textarea value={imgForm.legenda} onChange={(e) => setImgForm({...imgForm, legenda: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" rows={2} placeholder="Descreva a imagem..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordem</label>
                  <input type="number" value={imgForm.ordem} onChange={(e) => setImgForm({...imgForm, ordem: parseInt(e.target.value) || 0})} className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg"><Save className="w-4 h-4" /> Salvar</button>
                  <button type="button" onClick={() => setShowImgForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {imagens.map((img) => (
                <div key={img.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex gap-4">
                  <img src={img.imagem_url} alt={img.legenda} className="w-32 h-32 object-cover rounded-lg bg-gray-100" />
                  <div className="flex-1">
                    <p className="text-gray-700 font-medium mb-2">{img.legenda || "Sem legenda"}</p>
                    <p className="text-sm text-gray-500">Ordem: {img.ordem}</p>
                    <button onClick={() => handleDeleteImage(img.id)} className="mt-2 text-red-600 text-sm flex items-center gap-1 hover:underline">
                      <Trash2 className="w-4 h-4" /> Excluir
                    </button>
                  </div>
                </div>
              ))}
              {imagens.length === 0 && <p className="text-gray-500 text-center py-8">Nenhuma imagem adicionada ainda.</p>}
            </div>
          </div>
        )}

        {activeTab === "faq" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-matssa-azul">Perguntas Frequentes</h2>
              <button onClick={() => setShowFaqForm(true)} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover">
                <Plus className="w-4 h-4" /> Adicionar Pergunta
              </button>
            </div>

            {showFaqForm && (
              <form onSubmit={handleAddFaq} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
                <h3 className="font-bold text-matssa-azul">Nova Pergunta</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pergunta</label>
                  <input type="text" value={faqForm.pergunta} onChange={(e) => setFaqForm({...faqForm, pergunta: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Resposta</label>
                  <textarea value={faqForm.resposta} onChange={(e) => setFaqForm({...faqForm, resposta: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" rows={4} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordem</label>
                  <input type="number" value={faqForm.ordem} onChange={(e) => setFaqForm({...faqForm, ordem: parseInt(e.target.value) || 0})} className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg"><Save className="w-4 h-4" /> Salvar</button>
                  <button type="button" onClick={() => setShowFaqForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {faq.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-bold text-matssa-azul">{item.pergunta}</h3>
                    <button onClick={() => handleDeleteFaq(item.id)} className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-gray-600">{item.resposta}</p>
                </div>
              ))}
              {faq.length === 0 && <p className="text-gray-500 text-center py-8">Nenhuma pergunta adicionada ainda.</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}