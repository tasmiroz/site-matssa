"use client";
import { useEffect, useMemo, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ChevronDown, ExternalLink, Save, RotateCcw, Loader2 } from "lucide-react";
import { SECOES, montarTextos, type LinhaTexto } from "@/utils/conteudo";
import { salvarTexto, mensagemErro } from "@/utils/salvar-conteudo";
import { useAviso } from "./Aviso";

export default function AbaTextos({ supabase, onSujoChange }: { supabase: SupabaseClient; onSujoChange: (sujo: boolean) => void }) {
  const avisar = useAviso();
  const [original, setOriginal] = useState<Record<string, string> | null>(null);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);

  const carregar = async () => {
    const { data, error } = await supabase.from("secao_textos").select("id, secao, chave, valor");
    if (error) {
      avisar("erro", "Não foi possível carregar os textos.");
      return;
    }
    const textos = montarTextos(data as LinhaTexto[]);
    setOriginal(textos);
    setValores(textos);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial dos dados (assincrona)
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alterados = useMemo(
    () => (original ? Object.keys(valores).filter((k) => valores[k] !== original[k]) : []),
    [valores, original]
  );

  useEffect(() => onSujoChange(alterados.length > 0), [alterados.length, onSujoChange]);

  const salvarTudo = async () => {
    setSalvando(true);
    const erros: string[] = [];
    for (const s of SECOES) {
      for (const c of s.campos) {
        const k = `${s.id}_${c.chave}`;
        if (!alterados.includes(k)) continue;
        const erro = await salvarTexto(supabase, s.id, c.chave, valores[k].trim());
        if (erro) erros.push(`${c.rotulo}: ${mensagemErro(erro)}`);
      }
    }
    setSalvando(false);
    if (erros.length) {
      avisar("erro", erros.length === 1 ? erros[0] : `${erros.length} campos não foram salvos. ${erros[0]}`);
    } else {
      avisar("ok", `${alterados.length} ${alterados.length === 1 ? "texto salvo" : "textos salvos"}. Já está no site.`);
    }
    await carregar();
  };

  if (!original) return <p className="text-gray-500 py-10 text-center">Carregando textos...</p>;

  return (
    <div className="space-y-4 pb-28">
      <div>
        <h2 className="text-2xl font-bold text-matssa-azul">Textos do site</h2>
        <p className="text-gray-600 text-sm mt-1">
          Na mesma ordem em que aparecem no site. Edite quantos quiser e clique em <strong>Salvar alterações</strong>. Campo vazio volta ao texto padrão.
        </p>
      </div>

      {SECOES.map((s, i) => {
        const nAlterados = s.campos.filter((c) => alterados.includes(`${s.id}_${c.chave}`)).length;
        return (
          <details key={s.id} open={i === 0} className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <summary className="flex items-center justify-between gap-3 p-5 cursor-pointer list-none hover:bg-gray-50">
              <div>
                <h3 className="font-bold text-matssa-azul flex items-center gap-2">
                  {s.titulo}
                  {nAlterados > 0 && <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">{nAlterados} não salvo{nAlterados > 1 ? "s" : ""}</span>}
                </h3>
                <p className="text-sm text-gray-500">{s.descricao}</p>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" />
            </summary>

            <div className="px-5 pb-5 space-y-5 border-t border-gray-100 pt-5">
              <a href={`/#${s.ancora}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-matssa-verde-escuro hover:underline">
                <ExternalLink className="w-4 h-4" /> Ver esta parte no site
              </a>
              {s.campos.map((c) => {
                const k = `${s.id}_${c.chave}`;
                const mudou = alterados.includes(k);
                const comum = {
                  id: k,
                  value: valores[k],
                  placeholder: c.padrao,
                  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValores((v) => ({ ...v, [k]: e.target.value })),
                  className: `w-full p-3 border rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none ${mudou ? "border-amber-400 bg-amber-50/40" : "border-gray-300"}`,
                };
                return (
                  <div key={k}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label htmlFor={k} className="text-sm font-medium text-gray-700">{c.rotulo}</label>
                      {mudou && (
                        <button type="button" onClick={() => setValores((v) => ({ ...v, [k]: original[k] }))} className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1">
                          <RotateCcw className="w-3 h-3" /> desfazer
                        </button>
                      )}
                    </div>
                    {c.tipo === "texto" ? <textarea rows={3} {...comum} /> : <input type="text" {...comum} />}
                    {c.dica && <p className="text-xs text-gray-500 mt-1">{c.dica}</p>}
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}

      {/* Barra fixa de salvar */}
      <div className={`fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] transition-transform ${alterados.length ? "translate-y-0" : "translate-y-full"}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-gray-700">
            <strong>{alterados.length}</strong> {alterados.length === 1 ? "alteração não salva" : "alterações não salvas"}
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setValores(original)} disabled={salvando} className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">
              Descartar
            </button>
            <button type="button" onClick={salvarTudo} disabled={salvando} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-5 py-2 rounded-lg font-semibold text-sm disabled:opacity-60">
              {salvando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {salvando ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
