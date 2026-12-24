"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Plus, Save, FileText, Loader2 } from "lucide-react";
import { IconeServico } from "@/utils/icone-servico";
import { atualizarLinha, inserirLinha, apagarLinha, salvarOrdem } from "@/utils/salvar-conteudo";
import { SECOES_SERVICO, type ChaveSecao } from "@/utils/servico-secoes";
import { BotoesItem, mover } from "./ListaOrdenavel";
import { useAviso } from "./Aviso";

type Servico = { id: number; titulo: string; descricao: string; ordem: number; ativo: boolean } & Partial<Record<ChaveSecao, string | null>>;
const vazio = { titulo: "", descricao: "", itens: "", sinais: "", entregas: "", etapas: "" };

export default function AbaServicos({ supabase }: { supabase: SupabaseClient }) {
  const avisar = useAviso();
  const [servicos, setServicos] = useState<Servico[] | null>(null);
  const [editando, setEditando] = useState<number | "novo" | null>(null);
  const [form, setForm] = useState(vazio);
  const [ocupado, setOcupado] = useState(false);

  const carregar = async () => {
    const { data, error } = await supabase.from("servicos").select("*").order("ordem");
    if (error) avisar("erro", "Não foi possível carregar os serviços.");
    else setServicos(data as Servico[]);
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

  // As colunas existem depois de rodar o supabase/paginas-servico.sql
  const temSecoes = servicos !== null && servicos.length > 0 && "itens" in servicos[0];

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    const dados: Record<string, string> = { titulo: form.titulo.trim(), descricao: form.descricao.trim() };
    if (temSecoes) for (const s of SECOES_SERVICO) dados[s.chave] = form[s.chave].trim();
    const ok = editando === "novo"
      ? await executar(() => inserirLinha(supabase, "servicos", { ...dados, ativo: true, ordem: (servicos?.length ?? 0) + 1 }), "Serviço criado. Já está no site.")
      : await executar(() => atualizarLinha(supabase, "servicos", editando as number, dados), "Serviço salvo. Já está no site.");
    if (ok) setEditando(null);
  };

  const reordenar = (de: number, para: number) => {
    if (!servicos) return;
    const nova = mover(servicos, de, para);
    setServicos(nova);
    executar(() => salvarOrdem(supabase, "servicos", nova), "Ordem salva.");
  };

  if (!servicos) return <p className="text-gray-500 py-10 text-center">Carregando serviços...</p>;

  const formulario = (
    <form onSubmit={salvar} className="bg-white p-6 rounded-xl shadow-sm border-2 border-matssa-verde space-y-4">
      <h3 className="font-bold text-matssa-azul">{editando === "novo" ? "Novo serviço" : "Editar serviço"}</h3>
      <div>
        <label htmlFor="srv-titulo" className="block text-sm font-medium text-gray-700 mb-1">Nome do serviço</label>
        <input id="srv-titulo" type="text" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none" required maxLength={80} />
        <p className="text-xs text-gray-500 mt-1">O ícone é escolhido automaticamente pelo nome (ex.: &quot;Solar&quot; → sol, &quot;SPDA&quot; → raio).</p>
      </div>
      <div>
        <label htmlFor="srv-desc" className="block text-sm font-medium text-gray-700 mb-1">Descrição curta</label>
        <textarea id="srv-desc" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none" rows={3} required maxLength={300} />
        <p className="text-xs text-gray-500 mt-1">Aparece no cartão da página inicial e no topo da página do serviço. {form.descricao.length}/300</p>
      </div>
      {temSecoes && SECOES_SERVICO.map((s) => (
        <div key={s.chave}>
          <label htmlFor={`srv-${s.chave}`} className="block text-sm font-medium text-gray-700 mb-1">{s.titulo}</label>
          <textarea id={`srv-${s.chave}`} value={form[s.chave]} onChange={(e) => setForm({ ...form, [s.chave]: e.target.value })} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none" rows={5} />
          <p className="text-xs text-gray-500 mt-1">{s.dica} Um item por linha. Vazio, a seção não aparece.</p>
        </div>
      ))}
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
          <h2 className="text-2xl font-bold text-matssa-azul">Serviços</h2>
          <p className="text-gray-600 text-sm mt-1">Use as setas para mudar a ordem e &quot;Visível/Escondido&quot; para tirar um serviço do site sem apagá-lo.</p>
        </div>
        <button onClick={() => { setEditando("novo"); setForm(vazio); }} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover font-semibold">
          <Plus className="w-4 h-4" /> Novo serviço
        </button>
      </div>

      {editando === "novo" && formulario}

      <div className="space-y-4">
        {servicos.map((s, i) =>
          editando === s.id ? (
            <div key={s.id}>{formulario}</div>
          ) : (
            <div key={s.id} className={`bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col lg:flex-row justify-between lg:items-center gap-4 ${s.ativo ? "" : "opacity-60"}`}>
              <div className="flex gap-4 items-start flex-1 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-matssa-verde-claro text-matssa-verde-escuro flex items-center justify-center flex-shrink-0">
                  <IconeServico titulo={s.titulo} className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-matssa-azul">{s.titulo}</h3>
                  <p className="text-gray-600 text-sm">{s.descricao}</p>
                </div>
              </div>
              <BotoesItem
                indice={i} total={servicos.length} ativo={s.ativo} ocupado={ocupado}
                onSubir={() => reordenar(i, i - 1)}
                onDescer={() => reordenar(i, i + 1)}
                onAlternar={() => executar(() => atualizarLinha(supabase, "servicos", s.id, { ativo: !s.ativo }), s.ativo ? `"${s.titulo}" escondido do site.` : `"${s.titulo}" visível no site.`)}
                onEditar={() => { setEditando(s.id); setForm({ titulo: s.titulo, descricao: s.descricao, itens: s.itens ?? "", sinais: s.sinais ?? "", entregas: s.entregas ?? "", etapas: s.etapas ?? "" }); }}
                onExcluir={() => {
                  if (confirm(`Excluir "${s.titulo}" de vez, com as fotos e perguntas dele?\n\nSe quiser só tirar do site, use "Visível/Escondido".`))
                    executar(() => apagarLinha(supabase, "servicos", s.id), "Serviço excluído.");
                }}
                extra={
                  <Link href={`/admin/servico/${s.id}`} className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-matssa-azul text-white hover:bg-matssa-azul-escuro">
                    <FileText className="w-4 h-4" /> Fotos e perguntas
                  </Link>
                }
              />
            </div>
          )
        )}
        {servicos.length === 0 && <p className="text-gray-500 text-center py-8">Nenhum serviço cadastrado.</p>}
      </div>
    </div>
  );
}
