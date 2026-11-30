"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

const MIN_LENGTH = 8;

export default function NovaSenha() {
  const [status, setStatus] = useState<"checking" | "ready" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const [supabase] = useState(() => createClient());

  useEffect(() => {
    const init = async () => {
      // Links de recuperação antigos trazem a sessão no fragmento (#access_token=...)
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const access_token = hash.get("access_token");
      const refresh_token = hash.get("refresh_token");
      if (access_token && refresh_token) {
        await supabase.auth.setSession({ access_token, refresh_token });
        window.history.replaceState(null, "", window.location.pathname);
      }

      // Links novos (?code=...) são trocados por uma sessão automaticamente;
      // getSession espera essa troca terminar.
      const { data } = await supabase.auth.getSession();
      setStatus(data.session ? "ready" : "invalid");
    };
    init();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < MIN_LENGTH) {
      setError(`A senha precisa ter pelo menos ${MIN_LENGTH} caracteres.`);
      return;
    }
    if (password !== confirm) {
      setError("As senhas não são iguais.");
      return;
    }

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);

    if (error) {
      setError(
        error.message.toLowerCase().includes("different")
          ? "A nova senha precisa ser diferente da atual."
          : "Não foi possível alterar a senha. Tente novamente."
      );
      return;
    }

    router.push("/admin?senha=alterada");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <Link href="/login" className="flex items-center gap-2 text-matssa-verde-escuro hover:text-matssa-verde-hover mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Voltar
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-matssa-azul">Nova senha</h1>
          <p className="text-gray-500 text-sm mt-2">Escolha uma senha forte, com pelo menos {MIN_LENGTH} caracteres.</p>
        </div>

        {status === "checking" && <p className="text-center text-gray-500">Verificando o link...</p>}

        {status === "invalid" && (
          <div className="text-center space-y-4">
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" /> Este link é inválido ou expirou.
            </div>
            <Link href="/login" className="inline-block text-matssa-verde-escuro font-semibold hover:underline">
              Pedir um novo link em &quot;Esqueceu a senha?&quot;
            </Link>
          </div>
        )}

        {status === "ready" && (
          <>
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nova senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-matssa-verde outline-none" required minLength={MIN_LENGTH} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Repita a nova senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-matssa-verde outline-none" required minLength={MIN_LENGTH} />
                </div>
              </div>

              <button type="submit" disabled={saving} className="w-full bg-matssa-azul hover:bg-matssa-azul-escuro text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50">
                {saving ? "Salvando..." : "Salvar nova senha"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
