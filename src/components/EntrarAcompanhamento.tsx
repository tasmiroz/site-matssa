"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient as criarClienteSupabase } from "@supabase/supabase-js";
import { Lock, User, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { createClient as clienteDoSite } from "@/utils/supabase/client";
import { SISTEMA_SUPABASE_URL, SISTEMA_SUPABASE_ANON_KEY, tipoDoLogin, urlPortalComSessao } from "@/utils/portal";

// Login único da página "Acompanhar Obra":
//  • email da equipe MATSSA → painel de edição do site (/admin)
//  • CNPJ/CPF ou email de cliente → Portal do Cliente (obras do CNPJ)
export default function EntrarAcompanhamento({ whatsappAjuda }: { whatsappAjuda: string }) {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [ver, setVer] = useState(false);
  const [erro, setErro] = useState("");
  const [entrando, setEntrando] = useState(false);

  const entrarNoPortal = async (email: string) => {
    // Cliente do sistema só para este login (sem guardar sessão aqui no site)
    const sistema = criarClienteSupabase(SISTEMA_SUPABASE_URL, SISTEMA_SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await sistema.auth.signInWithPassword({ email, password: senha });
    if (error || !data.session) return false;
    window.location.assign(urlPortalComSessao(data.session.access_token, data.session.refresh_token));
    return true;
  };

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    const alvo = tipoDoLogin(login);
    if (!alvo) {
      setErro("Digite o CNPJ (14 números), o CPF (11 números) ou o email.");
      return;
    }
    setEntrando(true);
    try {
      if (alvo.tipo === "email") {
        // 1º: é da equipe? entra nas edições do site
        const site = clienteDoSite();
        const { error } = await site.auth.signInWithPassword({ email: alvo.email, password: senha });
        if (!error) {
          router.push("/admin");
          return;
        }
      }
      // 2º: cliente (CNPJ ou email cadastrado no portal)
      if (await entrarNoPortal(alvo.email)) return;
      setErro(alvo.tipo === "cnpj" ? "CNPJ ou senha incorretos." : "Email ou senha incorretos.");
    } catch {
      setErro("Sem conexão. Tente novamente.");
    } finally {
      setEntrando(false);
    }
  };

  const campo = "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-matssa-verde outline-none text-gray-800";

  return (
    <form onSubmit={entrar} className="text-left space-y-4">
      {erro && (
        <div role="alert" className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" /> {erro}
        </div>
      )}
      <div>
        <label htmlFor="acomp-login" className="block text-sm font-semibold text-gray-700 mb-1">CNPJ ou email</label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input id="acomp-login" value={login} onChange={(e) => setLogin(e.target.value)} autoComplete="username" placeholder="00.000.000/0000-00" className={campo} required />
        </div>
      </div>
      <div>
        <label htmlFor="acomp-senha" className="block text-sm font-semibold text-gray-700 mb-1">Senha</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input id="acomp-senha" type={ver ? "text" : "password"} value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" className={`${campo} pr-12`} required />
          <button type="button" onClick={() => setVer(!ver)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600" aria-label={ver ? "Esconder senha" : "Mostrar senha"}>
            {ver ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <button type="submit" disabled={entrando} className="w-full flex items-center justify-center gap-2 bg-matssa-azul hover:bg-matssa-azul-escuro text-white font-bold py-3.5 rounded-xl transition-all disabled:opacity-60 text-lg">
        {entrando && <Loader2 className="w-5 h-5 animate-spin" />} {entrando ? "Entrando..." : "Entrar"}
      </button>
      <div className="flex flex-wrap justify-between gap-2 text-sm">
        <a href={whatsappAjuda} target="_blank" rel="noopener noreferrer" className="text-matssa-verde-escuro font-semibold hover:underline">Cliente sem acesso ou sem senha?</a>
        <a href="/login" className="text-gray-500 hover:underline">Equipe: esqueci a senha</a>
      </div>
    </form>
  );
}
