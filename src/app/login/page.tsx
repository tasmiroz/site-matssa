"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { Lock, Mail, AlertCircle, ArrowLeft, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Login() {
  const [mode, setMode] = useState<"login" | "esqueci">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  const trocarModo = (novo: "login" | "esqueci") => {
    setMode(novo);
    setError("");
    setEnviado(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Email ou senha inválidos.");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/nova-senha`,
    });
    setLoading(false);
    if (error) {
      setError(
        error.status === 429
          ? "Muitos pedidos seguidos. Aguarde alguns minutos e tente de novo."
          : "Não foi possível enviar o email. Tente novamente em alguns minutos."
      );
    } else {
      setEnviado(true);
    }
  };

  const inputClass = "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-matssa-verde outline-none";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        {mode === "login" ? (
          <Link href="/" className="flex items-center gap-2 text-matssa-verde-escuro hover:text-matssa-verde-hover mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" /> Voltar ao site
          </Link>
        ) : (
          <button type="button" onClick={() => trocarModo("login")} className="flex items-center gap-2 text-matssa-verde-escuro hover:text-matssa-verde-hover mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" /> Voltar ao login
          </button>
        )}

        <div className="text-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-matssa.webp" alt="MATSSA Soluções Sustentáveis" width={180} height={72} className="h-14 w-auto mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-matssa-azul">
            {mode === "login" ? "MATSSA Admin" : "Esqueci minha senha"}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            {mode === "login"
              ? "Acesso restrito para edição do site"
              : "Digite seu email e enviaremos um link para você criar uma nova senha."}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}

        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
              </div>
            </div>

            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="senha" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputClass} pr-12`} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600" aria-label={showPassword ? "Esconder senha" : "Mostrar senha"}>
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <button type="button" onClick={() => trocarModo("esqueci")} className="text-sm text-matssa-verde-escuro font-semibold hover:underline">
                Esqueci minha senha
              </button>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-matssa-azul hover:bg-matssa-azul-escuro text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50">
              {loading ? "Entrando..." : "Acessar Painel"}
            </button>
          </form>
        )}

        {mode === "esqueci" && !enviado && (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div>
              <label htmlFor="email-recuperacao" className="block text-sm font-medium text-gray-700 mb-1">Email cadastrado</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="email-recuperacao" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required autoFocus />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50">
              {loading ? "Enviando..." : "Enviar link de recuperação"}
            </button>
          </form>
        )}

        {mode === "esqueci" && enviado && (
          <div className="text-center space-y-4">
            <CheckCircle2 className="w-14 h-14 text-matssa-verde-escuro mx-auto" />
            <p className="text-gray-700">
              Se <strong>{email}</strong> estiver cadastrado, você vai receber um email com um link para criar uma nova senha.
            </p>
            <p className="text-sm text-gray-500">
              Não chegou em alguns minutos? Confira a caixa de spam ou lixo eletrônico.
            </p>
            <button type="button" onClick={() => trocarModo("login")} className="w-full bg-matssa-azul hover:bg-matssa-azul-escuro text-white font-bold py-3 rounded-xl transition-all">
              Voltar ao login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
