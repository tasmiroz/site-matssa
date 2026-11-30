"use client";
import { useRef, useState } from "react";
import { Upload, Link2, Loader2, ImageIcon } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";

export const BUCKET_IMAGENS = "site";
const LADO_MAXIMO = 1600;

// Reduz a foto no próprio navegador antes de enviar (fotos de celular têm 4-10 MB)
async function reduzirImagem(arquivo: File): Promise<Blob> {
  if (arquivo.type === "image/svg+xml" || arquivo.type === "image/gif") return arquivo;
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, LADO_MAXIMO / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/webp", 0.85));
  return blob && blob.size < arquivo.size ? blob : arquivo;
}

type Props = {
  supabase: SupabaseClient;
  pasta: string;
  valor: string;
  onChange: (url: string) => void;
  rotulo?: string;
};

export default function EnviarImagem({ supabase, pasta, valor, onChange, rotulo = "Imagem" }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [modoLink, setModoLink] = useState(false);

  const enviar = async (arquivo: File) => {
    setErro("");
    if (!arquivo.type.startsWith("image/")) {
      setErro("Escolha um arquivo de imagem (JPG, PNG ou WEBP).");
      return;
    }
    setEnviando(true);
    try {
      const blob = await reduzirImagem(arquivo);
      const ext = blob.type === "image/webp" ? "webp" : (arquivo.name.split(".").pop() || "jpg").toLowerCase();
      const caminho = `${pasta}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from(BUCKET_IMAGENS).upload(caminho, blob, { contentType: blob.type || arquivo.type, cacheControl: "31536000" });
      if (error) {
        setErro(/bucket not found/i.test(error.message)
          ? "O envio de fotos ainda não foi ativado no Supabase. Use \"colar link\" por enquanto."
          : `Não foi possível enviar: ${error.message}`);
        return;
      }
      onChange(supabase.storage.from(BUCKET_IMAGENS).getPublicUrl(caminho).data.publicUrl);
    } catch {
      setErro("Não foi possível ler esta imagem. Tente outra.");
    } finally {
      setEnviando(false);
      if (input.current) input.current.value = "";
    }
  };

  return (
    <div>
      <span className="block text-sm font-medium text-gray-700 mb-1">{rotulo}</span>
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="w-28 h-28 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
          {valor ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={valor} alt="Prévia" className="w-full h-full object-contain" />
          ) : (
            <ImageIcon className="w-8 h-8 text-gray-300" />
          )}
        </div>
        <div className="flex-1 w-full space-y-2">
          <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && enviar(e.target.files[0])} />
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={enviando} onClick={() => input.current?.click()} className="flex items-center gap-2 bg-matssa-azul hover:bg-matssa-azul-escuro text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-60">
              {enviando ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {enviando ? "Enviando..." : valor ? "Trocar foto" : "Enviar foto"}
            </button>
            <button type="button" onClick={() => setModoLink(!modoLink)} className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-lg text-sm">
              <Link2 className="w-4 h-4" /> {modoLink ? "Esconder link" : "Colar link"}
            </button>
          </div>
          {modoLink && (
            <input type="url" value={valor} onChange={(e) => onChange(e.target.value)} placeholder="https://..." className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-matssa-verde outline-none" />
          )}
          <p className="text-xs text-gray-500">Do celular ou do computador. A foto é reduzida automaticamente.</p>
          {erro && <p className="text-xs text-red-600">{erro}</p>}
        </div>
      </div>
    </div>
  );
}
