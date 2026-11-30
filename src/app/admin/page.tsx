"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  LogOut, FileText, Settings, Plus, Trash2, Edit2, Save, 
  Type, Building2, Users, X, KeyRound
} from "lucide-react";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"textos" | "servicos" | "empresas">("textos");
  const supabase = createClient();
  const router = useRouter();

  // Estados de Dados
  const [textos, setTextos] = useState<Record<string, any[]>>({});
  const [servicos, setServicos] = useState<any[]>([]);
  const [empresas, setEmpresas] = useState<any[]>([]);

  // Estados de Formulário (Serviços)
  const [showServicoForm, setShowServicoForm] = useState(false);
  const [editServico, setEditServico] = useState<any>(null);
  const [formServico, setFormServico] = useState({ titulo: "", descricao: "", ordem: 0 });

  // Estados de Formulário (Empresas)
  const [showEmpresaForm, setShowEmpresaForm] = useState(false);
  const [editEmpresa, setEditEmpresa] = useState<any>(null);
  const [formEmpresa, setFormEmpresa] = useState({ nome: "", logo_url: "", descricao: "", ordem: 0 });

  // Estados de Edição de Texto (Inline)
  const [editandoTexto, setEditandoTexto] = useState<{id: number, valor: string} | null>(null);

  useEffect(() => {
    checkUser();
    fetchData();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) router.push("/login");
  };

  const [senhaAlterada, setSenhaAlterada] = useState(false);
  useEffect(() => {
    setSenhaAlterada(new URLSearchParams(window.location.search).get("senha") === "alterada");
  }, []);

  const fetchData = async () => {
    // 1. Buscar Textos
    const { data: textosData } = await supabase.from("secao_textos").select("*").order("id");
    if (textosData) {
      const grouped = textosData.reduce((acc: any, item: any) => {
        if (!acc[item.secao]) acc[item.secao] = [];
        acc[item.secao].push(item);
        return acc;
      }, {});
      setTextos(grouped);
    }

    // 2. Buscar Serviços
    const { data: servicosData } = await supabase.from("servicos").select("*").order("ordem");
    if (servicosData) setServicos(servicosData);

    // 3. Buscar Empresas
    const { data: empresasData } = await supabase.from("empresas_parceiras").select("*").order("ordem");
    if (empresasData) setEmpresas(empresasData);

    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // --- FUNÇÕES DE TEXTOS ---
  const handleSaveTexto = async (id: number, novoValor: string) => {
    await supabase.from("secao_textos").update({ valor: novoValor }).eq("id", id);
    setEditandoTexto(null);
    fetchData(); // Recarrega para garantir
  };

  // --- FUNÇÕES DE SERVIÇOS ---
  const handleSaveServico = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editServico) {
      await supabase.from("servicos").update(formServico).eq("id", editServico.id);
    } else {
      await supabase.from("servicos").insert([{ ...formServico, ativo: true }]);
    }
    setShowServicoForm(false);
    setEditServico(null);
    setFormServico({ titulo: "", descricao: "", ordem: 0 });
    fetchData();
  };

  const handleDeleteServico = async (id: number) => {
    if (confirm("Excluir este serviço?")) {
      await supabase.from("servicos").delete().eq("id", id);
      fetchData();
    }
  };

  // --- FUNÇÕES DE EMPRESAS ---
  const handleSaveEmpresa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editEmpresa) {
      await supabase.from("empresas_parceiras").update(formEmpresa).eq("id", editEmpresa.id);
    } else {
      await supabase.from("empresas_parceiras").insert([{ ...formEmpresa, ativo: true }]);
    }
    setShowEmpresaForm(false);
    setEditEmpresa(null);
    setFormEmpresa({ nome: "", logo_url: "", descricao: "", ordem: 0 });
    fetchData();
  };

  const handleDeleteEmpresa = async (id: number) => {
    if (confirm("Excluir esta empresa?")) {
      await supabase.from("empresas_parceiras").delete().eq("id", id);
      fetchData();
    }
  };

  if (loading) return <div className="p-10 text-center text-gray-500">Carregando painel...</div>;

  const secaoLabels: Record<string, string> = {
    hero: " Início (Hero)",
    servicos: "⚡ Seção de Serviços",
    sobre: "🏢 Sobre Nós"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-matssa-azul text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Settings className="w-5 h-5 text-matssa-verde" /> Painel MATSSA
        </h1>
        <div className="flex gap-3">
          <Link href="/" className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm flex items-center gap-2">
            Ver Site
          </Link>
          <Link href="/nova-senha" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm">
            <KeyRound className="w-4 h-4" /> Alterar senha
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {senhaAlterada && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex justify-between items-center">
            <span>Senha alterada com sucesso.</span>
            <button onClick={() => setSenhaAlterada(false)} aria-label="Fechar"><X className="w-4 h-4" /></button>
          </div>
        )}

        {/* Navegação por Abas */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 pb-4">
          <button onClick={() => setActiveTab("textos")} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${activeTab === "textos" ? "bg-matssa-verde-escuro text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}>
            <Type className="w-4 h-4" /> Textos do Site
          </button>
          <button onClick={() => setActiveTab("servicos")} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${activeTab === "servicos" ? "bg-matssa-verde-escuro text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}>
            <FileText className="w-4 h-4" /> Serviços ({servicos.length})
          </button>
          <button onClick={() => setActiveTab("empresas")} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${activeTab === "empresas" ? "bg-matssa-verde-escuro text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}>
            <Users className="w-4 h-4" /> Empresas Parceiras ({empresas.length})
          </button>
        </div>

        {/* ================= ABA 1: TEXTOS DO SITE ================= */}
        {activeTab === "textos" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-matssa-azul">Editar Textos do Site</h2>
            {Object.entries(textos).map(([secao, items]) => (
              <div key={secao} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-matssa-verde-escuro mb-4 border-b pb-2">{secaoLabels[secao] || secao}</h3>
                <div className="space-y-4">
                  {items.map((item: any) => (
                    <div key={item.id} className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                      <div className="w-full md:w-1/3">
                        <label className="text-sm font-medium text-gray-700 capitalize">{item.chave.replace(/_/g, ' ')}</label>
                      </div>
                      <div className="w-full md:w-2/3 flex gap-2">
                        {editandoTexto && editandoTexto.id === item.id ? (
                          <>
                            <input
                              type="text"
                              value={editandoTexto.valor}
                              onChange={(e) => setEditandoTexto({ id: item.id, valor: e.target.value })}
                              className="flex-1 p-2 border border-matssa-verde rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none"
                              autoFocus
                            />
                            <button onClick={() => handleSaveTexto(item.id, editandoTexto.valor)} aria-label="Salvar" className="bg-matssa-verde-escuro text-white p-2 rounded-lg hover:bg-matssa-verde-hover">
                              <Save className="w-4 h-4" />
                            </button>
                            <button onClick={() => setEditandoTexto(null)} className="bg-gray-200 text-gray-600 p-2 rounded-lg hover:bg-gray-300">
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <div className="flex-1 p-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 truncate">
                              {item.valor}
                            </div>
                            <button onClick={() => setEditandoTexto({id: item.id, valor: item.valor})} className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600">
                              <Edit2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= ABA 2: SERVIÇOS ================= */}
        {activeTab === "servicos" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-matssa-azul">Gerenciar Serviços</h2>
              <button onClick={() => { setShowServicoForm(true); setEditServico(null); setFormServico({ titulo: "", descricao: "", ordem: servicos.length + 1 }); }} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover">
                <Plus className="w-4 h-4" /> Novo Serviço
              </button>
            </div>

            {showServicoForm && (
              <form onSubmit={handleSaveServico} className="bg-white p-6 rounded-xl shadow-sm border border-matssa-verde space-y-4">
                <h3 className="font-bold text-matssa-azul">{editServico ? "Editar Serviço" : "Novo Serviço"}</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                  <input type="text" value={formServico.titulo} onChange={(e) => setFormServico({...formServico, titulo: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                  <textarea value={formServico.descricao} onChange={(e) => setFormServico({...formServico, descricao: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" rows={3} required />
                </div>
                <div className="w-32">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordem</label>
                  <input type="number" value={formServico.ordem} onChange={(e) => setFormServico({...formServico, ordem: parseInt(e.target.value) || 0})} className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg"><Save className="w-4 h-4" /> Salvar</button>
                  <button type="button" onClick={() => setShowServicoForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {servicos.map((servico) => (
                <div key={servico.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-matssa-azul">{servico.titulo}</h3>
                    <p className="text-gray-600 text-sm">{servico.descricao}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => { setEditServico(servico); setFormServico({ titulo: servico.titulo, descricao: servico.descricao, ordem: servico.ordem }); setShowServicoForm(true); }} className="flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 text-sm">
                      <Edit2 className="w-4 h-4" /> Editar
                    </button>
                    <Link href={`/admin/servico/${servico.id}`} className="flex items-center gap-1 bg-matssa-verde-escuro text-white px-3 py-2 rounded-lg hover:bg-matssa-verde-hover text-sm">
                      <FileText className="w-4 h-4" /> Imagens e FAQ
                    </Link>
                    <button onClick={() => handleDeleteServico(servico.id)} className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 text-sm">
                      <Trash2 className="w-4 h-4" /> Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ABA 3: EMPRESAS PARCEIRAS ================= */}
        {activeTab === "empresas" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-matssa-azul">Empresas que Confiam em Nós</h2>
              <button onClick={() => { setShowEmpresaForm(true); setEditEmpresa(null); setFormEmpresa({ nome: "", logo_url: "", descricao: "", ordem: empresas.length + 1 }); }} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover">
                <Plus className="w-4 h-4" /> Nova Empresa
              </button>
            </div>

            {showEmpresaForm && (
              <form onSubmit={handleSaveEmpresa} className="bg-white p-6 rounded-xl shadow-sm border border-matssa-verde space-y-4">
                <h3 className="font-bold text-matssa-azul">{editEmpresa ? "Editar Empresa" : "Nova Empresa Parceira"}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Empresa</label>
                    <input type="text" value={formEmpresa.nome} onChange={(e) => setFormEmpresa({...formEmpresa, nome: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">URL da Logo</label>
                    <input type="text" value={formEmpresa.logo_url} onChange={(e) => setFormEmpresa({...formEmpresa, logo_url: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" placeholder="https://..." required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Serviços Realizados</label>
                  <textarea value={formEmpresa.descricao} onChange={(e) => setFormEmpresa({...formEmpresa, descricao: e.target.value})} className="w-full p-3 border border-gray-300 rounded-lg" rows={3} required />
                </div>
                <div className="w-32">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordem</label>
                  <input type="number" value={formEmpresa.ordem} onChange={(e) => setFormEmpresa({...formEmpresa, ordem: parseInt(e.target.value) || 0})} className="w-full p-3 border border-gray-300 rounded-lg" />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg"><Save className="w-4 h-4" /> Salvar</button>
                  <button type="button" onClick={() => setShowEmpresaForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {empresas.map((empresa) => (
                <div key={empresa.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center text-center">
                  <img src={empresa.logo_url} alt={empresa.nome} className="w-20 h-20 object-contain mb-4 bg-gray-50 p-2 rounded-lg" />
                  <h3 className="font-bold text-matssa-azul mb-2">{empresa.nome}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{empresa.descricao}</p>
                  <div className="flex gap-2 w-full">
                    <button onClick={() => { setEditEmpresa(empresa); setFormEmpresa({ nome: empresa.nome, logo_url: empresa.logo_url, descricao: empresa.descricao, ordem: empresa.ordem }); setShowEmpresaForm(true); }} className="flex-1 flex items-center justify-center gap-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 text-sm">
                      <Edit2 className="w-4 h-4" /> Editar
                    </button>
                    <button onClick={() => handleDeleteEmpresa(empresa.id)} className="flex-1 flex items-center justify-center gap-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 text-sm">
                      <Trash2 className="w-4 h-4" /> Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}