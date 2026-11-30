"use client";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, Type, Phone, FileText, Users, KeyRound, ExternalLink, X, Pencil } from "lucide-react";
import { AvisoProvider } from "@/components/admin/Aviso";
import AbaTextos from "@/components/admin/AbaTextos";
import AbaContatos from "@/components/admin/AbaContatos";
import AbaServicos from "@/components/admin/AbaServicos";
import AbaEmpresas from "@/components/admin/AbaEmpresas";

const ABAS = [
  { id: "textos", rotulo: "Textos do site", Icone: Type },
  { id: "contatos", rotulo: "Contatos", Icone: Phone },
  { id: "servicos", rotulo: "Serviços", Icone: FileText },
  { id: "empresas", rotulo: "Empresas", Icone: Users },
] as const;
type Aba = (typeof ABAS)[number]["id"];

export default function AdminDashboard() {
  const [supabase] = useState(() => createClient());
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [aba, setAba] = useState<Aba>("textos");
  const [sujo, setSujo] = useState(false);
  const [senhaAlterada, setSenhaAlterada] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push("/login");
      else setEmail(user.email ?? "");
    });
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lido da URL so no navegador
    setSenhaAlterada(params.get("senha") === "alterada");
    const abaUrl = params.get("aba");
    if (ABAS.some((a) => a.id === abaUrl)) setAba(abaUrl as Aba);
  }, [supabase, router]);

  // Avisa antes de fechar a página com alterações não salvas
  useEffect(() => {
    if (!sujo) return;
    const aviso = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", aviso);
    return () => window.removeEventListener("beforeunload", aviso);
  }, [sujo]);

  const onSujoChange = useCallback((v: boolean) => setSujo(v), []);

  const trocarAba = (nova: Aba) => {
    if (nova === aba) return;
    if (sujo && !confirm("Você tem alterações não salvas. Sair desta aba e perder as alterações?")) return;
    setSujo(false);
    setAba(nova);
    window.history.replaceState(null, "", `/admin?aba=${nova}`);
  };

  const handleLogout = async () => {
    if (sujo && !confirm("Você tem alterações não salvas. Sair mesmo assim?")) return;
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (email === null) return <div className="p-10 text-center text-gray-500">Carregando painel...</div>;

  return (
    <AvisoProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-matssa-azul text-white shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-matssa-branco.webp" alt="MATSSA" width={110} height={44} className="h-9 w-auto" />
              <div className="min-w-0 hidden sm:block">
                <p className="font-bold leading-tight">Painel do site</p>
                <p className="text-xs text-blue-100 truncate">{email}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href="/?editar=1" target="_blank" rel="noopener noreferrer" className="bg-matssa-verde text-matssa-noite hover:bg-[#a9d06c] px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2" title="Abre o site com lápis para editar os textos direto na página">
                <Pencil className="w-4 h-4" /> <span className="hidden sm:inline">Editar no site</span>
              </a>
              <a href="/" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-sm flex items-center gap-2">
                <ExternalLink className="w-4 h-4" /> <span className="hidden sm:inline">Ver site</span>
              </a>
              <Link href="/nova-senha" className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-sm flex items-center gap-2" title="Alterar senha">
                <KeyRound className="w-4 h-4" /> <span className="hidden md:inline">Alterar senha</span>
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg text-sm" title="Sair">
                <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Sair</span>
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-4 sm:p-6">
          {senhaAlterada && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex justify-between items-center">
              <span>Senha alterada com sucesso.</span>
              <button onClick={() => setSenhaAlterada(false)} aria-label="Fechar"><X className="w-4 h-4" /></button>
            </div>
          )}

          <nav className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-1 px-1" aria-label="Seções do painel">
            {ABAS.map(({ id, rotulo, Icone }) => (
              <button
                key={id}
                onClick={() => trocarAba(id)}
                aria-current={aba === id ? "page" : undefined}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold whitespace-nowrap transition ${aba === id ? "bg-matssa-verde-escuro text-white shadow" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}`}
              >
                <Icone className="w-4 h-4" /> {rotulo}
              </button>
            ))}
          </nav>

          {aba === "textos" && <AbaTextos supabase={supabase} onSujoChange={onSujoChange} />}
          {aba === "contatos" && <AbaContatos supabase={supabase} onSujoChange={onSujoChange} />}
          {aba === "servicos" && <AbaServicos supabase={supabase} />}
          {aba === "empresas" && <AbaEmpresas supabase={supabase} />}
        </div>
      </div>
    </AvisoProvider>
  );
}
