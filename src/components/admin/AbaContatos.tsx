"use client";
import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { Save, Loader2, ExternalLink } from "lucide-react";
import { CAMPOS_CONTATO } from "@/utils/conteudo";
import { CONTATO_PADRAO, formatarTelefone, linkWhatsapp } from "@/utils/contato";
import { salvarConfig, mensagemErro } from "@/utils/salvar-conteudo";
import { useAviso } from "./Aviso";

export default function AbaContatos({ supabase, onSujoChange }: { supabase: SupabaseClient; onSujoChange: (sujo: boolean) => void }) {
  const avisar = useAviso();
  const [original, setOriginal] = useState<Record<string, string> | null>(null);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [salvando, setSalvando] = useState(false);

  const carregar = async () => {
    const { data, error } = await supabase.from("config_empresa").select("chave, valor");
    if (error) {
      avisar("erro", "Não foi possível carregar os contatos.");
      return;
    }
    const doBanco = Object.fromEntries((data ?? []).map((l) => [l.chave, l.valor ?? ""]));
    const v = Object.fromEntries(CAMPOS_CONTATO.map((c) => [c.chave, doBanco[c.chave] ?? ""]));
    setOriginal(v);
    setValores(v);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial dos dados (assincrona)
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alterados = original ? CAMPOS_CONTATO.filter((c) => valores[c.chave] !== original[c.chave]) : [];
  useEffect(() => onSujoChange(alterados.length > 0), [alterados.length, onSujoChange]);

  const validar = (): string | null => {
    const w = (valores.whatsapp || "").replace(/\D/g, "");
    if (w && (w.length < 12 || w.length > 13 || !w.startsWith("55"))) return "WhatsApp: use 55 + DDD + número, ex.: 5586999205088.";
    const t = (valores.telefone_escritorio || "").replace(/\D/g, "");
    if (t && (t.length < 12 || t.length > 13 || !t.startsWith("55"))) return "Telefone do escritório: use 55 + DDD + número, ex.: 5586999205088.";
    if (valores.email_contato && !/^\S+@\S+\.\S+$/.test(valores.email_contato)) return "Email inválido.";
    if (valores.instagram && !/^https?:\/\//.test(valores.instagram)) return "Instagram: cole o endereço completo, começando com https://";
    return null;
  };

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    const invalido = validar();
    if (invalido) {
      avisar("erro", invalido);
      return;
    }
    setSalvando(true);
    const erros: string[] = [];
    for (const c of alterados) {
      const valor = c.tipo === "numero" ? valores[c.chave].replace(/\D/g, "") : valores[c.chave].trim();
      const erro = await salvarConfig(supabase, c.chave, valor);
      if (erro) erros.push(`${c.rotulo}: ${mensagemErro(erro)}`);
    }
    setSalvando(false);
    if (erros.length) avisar("erro", erros[0]);
    else avisar("ok", "Contatos salvos. Já está no site.");
    await carregar();
  };

  if (!original) return <p className="text-gray-500 py-10 text-center">Carregando contatos...</p>;

  const whatsAtual = (valores.whatsapp || "").replace(/\D/g, "") || CONTATO_PADRAO.whatsapp;

  return (
    <form onSubmit={salvar} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-matssa-azul">Contatos da empresa</h2>
        <p className="text-gray-600 text-sm mt-1">Usados no botão do WhatsApp, no formulário de orçamento, na seção de contato e no rodapé de todas as páginas.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-5">
        {CAMPOS_CONTATO.map((c) => (
          <div key={c.chave}>
            <label htmlFor={`cfg-${c.chave}`} className="block text-sm font-medium text-gray-700 mb-1">{c.rotulo}</label>
            <input
              id={`cfg-${c.chave}`}
              type={c.chave === "email_contato" ? "email" : c.chave === "instagram" ? "url" : c.tipo === "numero" ? "tel" : "text"}
              inputMode={c.tipo === "numero" ? "numeric" : undefined}
              value={valores[c.chave]}
              placeholder={c.placeholder}
              onChange={(e) => setValores((v) => ({ ...v, [c.chave]: e.target.value }))}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none ${valores[c.chave] !== original[c.chave] ? "border-amber-400 bg-amber-50/40" : "border-gray-300"}`}
            />
            {c.dica && <p className="text-xs text-gray-500 mt-1">{c.dica}</p>}
            {c.chave === "whatsapp" && (
              <a href={linkWhatsapp(whatsAtual)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-matssa-verde-escuro hover:underline mt-1">
                <ExternalLink className="w-3 h-3" /> Testar: abre o WhatsApp de {formatarTelefone(whatsAtual)}
              </a>
            )}
          </div>
        ))}

        <button type="submit" disabled={salvando || alterados.length === 0} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-5 py-3 rounded-lg font-semibold disabled:opacity-50">
          {salvando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {salvando ? "Salvando..." : alterados.length ? "Salvar contatos" : "Nada para salvar"}
        </button>
      </div>
    </form>
  );
}
