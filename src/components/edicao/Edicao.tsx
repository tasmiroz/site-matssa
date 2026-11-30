"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Pencil, X, Save, Loader2, LayoutDashboard } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { salvarTexto, mensagemErro } from "@/utils/salvar-conteudo";
import { AvisoProvider, useAviso } from "@/components/admin/Aviso";

type Estado = { ativo: boolean; abrir: (alvo: Alvo) => void };
type Alvo = { secao: string; chave: string; valor: string; rotulo: string; multilinha: boolean };

const EdicaoContext = createContext<Estado>({ ativo: false, abrir: () => {} });
const CHAVE_SESSAO = "matssa-modo-edicao";

// Liga o "modo edição" quando o site é aberto com ?editar=1 por alguém logado no painel
export function EdicaoProvider({ children }: { children: React.ReactNode }) {
  return (
    <AvisoProvider>
      <EdicaoInterno>{children}</EdicaoInterno>
    </AvisoProvider>
  );
}

function EdicaoInterno({ children }: { children: React.ReactNode }) {
  const [ativo, setAtivo] = useState(false);
  const [alvo, setAlvo] = useState<Alvo | null>(null);
  const [supabase] = useState(() => createClient());

  useEffect(() => {
    const url = new URL(window.location.href);
    const pediu = url.searchParams.get("editar") === "1" || sessionStorage.getItem(CHAVE_SESSAO) === "1";
    if (!pediu) return;
    if (url.searchParams.has("editar")) {
      url.searchParams.delete("editar");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        sessionStorage.setItem(CHAVE_SESSAO, "1");
        setAtivo(true);
      }
    });
  }, [supabase]);

  const sair = () => {
    sessionStorage.removeItem(CHAVE_SESSAO);
    setAtivo(false);
  };

  return (
    <EdicaoContext.Provider value={{ ativo, abrir: setAlvo }}>
      {children}
      {ativo && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[90] bg-matssa-noite text-white rounded-full shadow-2xl pl-4 pr-2 py-2 flex items-center gap-3 text-sm max-w-[94vw]">
          <Pencil className="w-4 h-4 text-matssa-verde flex-shrink-0" />
          <span className="hidden sm:inline">Modo edição: clique em um texto com contorno verde</span>
          <span className="sm:hidden">Toque num texto para editar</span>
          <a href="/admin" className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full" title="Voltar ao painel">
            <LayoutDashboard className="w-4 h-4" /> <span className="hidden sm:inline">Painel</span>
          </a>
          <button onClick={sair} className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full" title="Sair do modo edição">
            <X className="w-4 h-4" /> <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      )}
      {alvo && <JanelaEdicao alvo={alvo} supabase={supabase} fechar={() => setAlvo(null)} />}
    </EdicaoContext.Provider>
  );
}

function JanelaEdicao({ alvo, supabase, fechar }: { alvo: Alvo; supabase: ReturnType<typeof createClient>; fechar: () => void }) {
  const [valor, setValor] = useState(alvo.valor);
  const [salvando, setSalvando] = useState(false);
  const avisar = useAviso();
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !salvando && fechar();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fechar, salvando]);

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault();
    setSalvando(true);
    const erro = await salvarTexto(supabase, alvo.secao, alvo.chave, valor.trim());
    setSalvando(false);
    if (erro) {
      avisar("erro", mensagemErro(erro));
      return;
    }
    avisar("ok", "Texto salvo. Já está no site.");
    fechar();
    router.refresh();
  };

  return createPortal(
    <div className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => !salvando && fechar()}>
      <form onSubmit={salvar} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="edicao-titulo" className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 space-y-4 text-left">
        <div className="flex justify-between items-start gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-matssa-verde-escuro">Editar texto</p>
            <h2 id="edicao-titulo" className="text-lg font-bold text-matssa-azul">{alvo.rotulo}</h2>
          </div>
          <button type="button" onClick={fechar} className="p-2 hover:bg-gray-100 rounded-full" aria-label="Fechar"><X className="w-5 h-5 text-gray-500" /></button>
        </div>
        {alvo.multilinha ? (
          <textarea value={valor} onChange={(e) => setValor(e.target.value)} rows={5} autoFocus className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-matssa-verde outline-none" />
        ) : (
          <input value={valor} onChange={(e) => setValor(e.target.value)} autoFocus className="w-full p-3 border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-matssa-verde outline-none" />
        )}
        <p className="text-xs text-gray-500">Se deixar vazio, volta ao texto padrão.</p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={fechar} className="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100">Cancelar</button>
          <button type="submit" disabled={salvando || valor === alvo.valor} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-5 py-2 rounded-lg font-semibold disabled:opacity-50">
            {salvando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} {salvando ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </div>,
    document.body
  );
}

// Envolve um texto do site. Fora do modo edição, mostra só o texto.
export function Editavel({ secao, chave, valor, rotulo, multilinha = false }: { secao: string; chave: string; valor: string; rotulo: string; multilinha?: boolean }) {
  const { ativo, abrir } = useContext(EdicaoContext);
  if (!ativo) return <>{valor}</>;
  return (
    <span
      role="button"
      tabIndex={0}
      title={`Editar: ${rotulo}`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); abrir({ secao, chave, valor, rotulo, multilinha }); }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir({ secao, chave, valor, rotulo, multilinha }); } }}
      className="relative cursor-pointer rounded outline-2 outline-dashed outline-offset-4 outline-matssa-verde hover:bg-matssa-verde/15 transition-colors"
    >
      {valor}
      <Pencil aria-hidden className="inline-block w-3.5 h-3.5 ml-1 align-super text-matssa-verde" />
    </span>
  );
}
