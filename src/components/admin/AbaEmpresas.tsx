"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Plus, Save, Loader2 } from "lucide-react";
import { atualizarLinha, inserirLinha, apagarLinha, salvarOrdem } from "@/utils/salvar-conteudo";
import { BotoesItem, mover } from "./ListaOrdenavel";
import EnviarImagem from "./EnviarImagem";
import { useAviso } from "./Aviso";

type Empresa = { id: number; nome: string; logo_url: string; descricao: string; ordem: number; ativo: boolean };
const vazio = { nome: "", logo_url: "", descricao: "" };

export default function AbaEmpresas({ supabase }: { supabase: SupabaseClient }) {
  const avisar = useAviso();
  const [empresas, setEmpresas] = useState<Empresa[] | null>(null);
  const [editando, setEditando] = useState<number | "nova" | null>(null);
  const [form, setForm] = useState(vazio);
  const [ocupado, setOcupado] = useState(false);

  const carregar = async () => {
    const { data, error } = await supabase.from("empresas_parceiras").select("id, nome, logo_url, descricao, ordem, ativo").order("ordem");
    if (error) avisar("erro", "Não foi possível carregar as empresas.");
    else setEmpresas(data as Empresa[]);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial dos dados (assincrona)
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const executar = async (acao: () => Promise<string | null>, ok: string) => {
    setOcupado(true);
    const erro = await acao();
    setOcupado(false);
    avisar(erro ? "erro" : "ok", erro ?? ok);
    await carregar();
    return !erro;
  };

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    const dados = { nome: form.nome.trim(), logo_url: form.logo_url.trim(), descricao: form.descricao.trim() };
    const ok = editando === "nova"
      ? await executar(() => inserirLinha(supabase, "empresas_parceiras", { ...dados, ativo: true, ordem: (empresas?.length ?? 0) + 1 }), "Empresa adicionada. Já está no site.")
      : await executar(() => atualizarLinha(supabase, "empresas_parceiras", editando as number, dados), "Empresa salva. Já está no site.");
    if (ok) setEditando(null);
  };

  const reordenar = (de: number, para: number) => {
    if (!empresas) return;
    const nova = mover(empresas, de, para);
    setEmpresas(nova);
    executar(() => salvarOrdem(supabase, "empresas_parceiras", nova), "Ordem salva.");
  };

  if (!empresas) return <p className="text-gray-500 py-10 text-center">Carregando empresas...</p>;

  const formulario = (
    <form onSubmit={salvar} className="bg-white p-6 rounded-xl shadow-sm border-2 border-matssa-verde space-y-4">
      <h3 className="font-bold text-matssa-azul">{editando === "nova" ? "Nova empresa parceira" : "Editar empresa"}</h3>
      <div>
        <label htmlFor="emp-nome" className="block text-sm font-medium text-gray-700 mb-1">Nome da empresa</label>
        <input id="emp-nome" type="text" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none" required />
      </div>
      <EnviarImagem supabase={supabase} pasta="empresas" valor={form.logo_url} onChange={(url) => setForm((f) => ({ ...f, logo_url: url }))} rotulo="Logo da empresa (sem logo, aparece o nome)" />
      <div>
        <label htmlFor="emp-desc" className="block text-sm font-medium text-gray-700 mb-1">Serviço realizado / descrição (opcional)</label>
        <textarea id="emp-desc" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none" rows={3} />
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={ocupado} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-60">
          {ocupado ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Salvar
        </button>
        <button type="button" onClick={() => setEditando(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
      </div>
    </form>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-matssa-azul">Empresas parceiras</h2>
          <p className="text-gray-600 text-sm mt-1">Clientes que aparecem em &quot;Quem já atendemos&quot;. A seção some do site se nenhuma estiver visível.</p>
        </div>
        <button onClick={() => { setEditando("nova"); setForm(vazio); }} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover font-semibold">
          <Plus className="w-4 h-4" /> Nova empresa
        </button>
      </div>

      {editando === "nova" && formulario}

      <div className="space-y-4">
        {empresas.map((emp, i) =>
          editando === emp.id ? (
            <div key={emp.id}>{formulario}</div>
          ) : (
            <div key={emp.id} className={`bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col lg:flex-row justify-between lg:items-center gap-4 ${emp.ativo ? "" : "opacity-60"}`}>
              <div className="flex gap-4 items-center flex-1 min-w-0">
                {emp.logo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={emp.logo_url} alt={emp.nome} className="w-16 h-16 object-contain bg-gray-50 p-1 rounded-lg flex-shrink-0" />
                ) : (
                  <div className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center text-xs text-gray-500 text-center">Sem logo</div>
                )}
                <div className="min-w-0">
                  <h3 className="font-bold text-matssa-azul">{emp.nome}</h3>
                  <p className="text-gray-600 text-sm">{emp.descricao}</p>
                </div>
              </div>
              <BotoesItem
                indice={i} total={empresas.length} ativo={emp.ativo} ocupado={ocupado}
                onSubir={() => reordenar(i, i - 1)}
                onDescer={() => reordenar(i, i + 1)}
                onAlternar={() => executar(() => atualizarLinha(supabase, "empresas_parceiras", emp.id, { ativo: !emp.ativo }), emp.ativo ? `"${emp.nome}" escondida do site.` : `"${emp.nome}" visível no site.`)}
                onEditar={() => { setEditando(emp.id); setForm({ nome: emp.nome, logo_url: emp.logo_url, descricao: emp.descricao }); }}
                onExcluir={() => {
                  if (confirm(`Excluir "${emp.nome}" de vez?`)) executar(() => apagarLinha(supabase, "empresas_parceiras", emp.id), "Empresa excluída.");
                }}
              />
            </div>
          )
        )}
        {empresas.length === 0 && <p className="text-gray-500 text-center py-8">Nenhuma empresa cadastrada.</p>}
      </div>
    </div>
  );
}
