"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { Lock, Mail, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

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

  const handleForgotPassword = async () => {
    setError("");
    setInfo("");
    if (!email) {
      setError("Digite seu email acima para receber o link de recuperação.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/nova-senha`,
    });
    if (error) setError("Erro ao enviar email. Tente novamente em alguns minutos.");
    else setInfo("Se este email estiver cadastrado, você receberá um link para criar uma nova senha.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <Link href="/" className="flex items-center gap-2 text-[#2d7a3e] hover:text-green-700 mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Voltar ao site
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#1e3a5f]">MATSSA Admin</h1>
          <p className="text-gray-500 text-sm mt-2">Acesso restrito para edição do site</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        {info && (
          <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-lg">
            {info}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2d7a3e] outline-none" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2d7a3e] outline-none" required />
            </div>
          </div>

          <button type="button" onClick={handleForgotPassword} className="text-sm text-[#2d7a3e] hover:underline text-right w-full block">
            Esqueceu a senha?
          </button>

          <button type="submit" disabled={loading} className="w-full bg-[#1e3a5f] hover:bg-[#152a45] text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50">
            {loading ? "Entrando..." : "Acessar Painel"}
          </button>
        </form>
      </div>
    </div>
  );
}