"use client";
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useParams, useRouter } from "next/navigation";
import { Plus, Trash2, Save, ArrowLeft, ImageIcon, MessageSquare, ArrowUp, ArrowDown, Edit2, Loader2, ExternalLink } from "lucide-react";
import { AvisoProvider, useAviso } from "@/components/admin/Aviso";
import EnviarImagem from "@/components/admin/EnviarImagem";
import { mover } from "@/components/admin/ListaOrdenavel";
import { atualizarLinha, inserirLinha, apagarLinha, salvarOrdem } from "@/utils/salvar-conteudo";
import { IconeServico } from "@/utils/icone-servico";

type Imagem = { id: number; imagem_url: string; legenda: string | null; ordem: number };
type Pergunta = { id: number; pergunta: string; resposta: string; ordem: number };

export default function ServicoAdminPage() {
  return (
    <AvisoProvider>
      <Conteudo />
    </AvisoProvider>
  );
}

function Conteudo() {
  const params = useParams();
  const router = useRouter();
  const avisar = useAviso();
  const [supabase] = useState(() => createClient());
  const id = Number(params.id);

  const [carregando, setCarregando] = useState(true);
  const [servico, setServico] = useState<{ id: number; titulo: string } | null>(null);
  const [imagens, setImagens] = useState<Imagem[]>([]);
  const [faq, setFaq] = useState<Pergunta[]>([]);
  const [aba, setAba] = useState<"imagens" | "faq">("imagens");
  const [ocupado, setOcupado] = useState(false);

  const [imgForm, setImgForm] = useState<{ aberto: boolean; imagem_url: string; legenda: string }>({ aberto: false, imagem_url: "", legenda: "" });
  const [faqForm, setFaqForm] = useState<{ editando: number | "nova" | null; pergunta: string; resposta: string }>({ editando: null, pergunta: "", resposta: "" });

  const carregar = useCallback(async () => {
    if (!Number.isInteger(id)) {
      setCarregando(false);
      return;
    }
    const [s, i, f] = await Promise.all([
      supabase.from("servicos").select("id, titulo").eq("id", id).maybeSingle(),
      supabase.from("servico_imagens").select("id, imagem_url, legenda, ordem").eq("servico_id", id).order("ordem"),
      supabase.from("servico_faq").select("id, pergunta, resposta, ordem").eq("servico_id", id).order("ordem"),
    ]);
    setServico(s.data);
    setImagens((i.data as Imagem[]) ?? []);
    setFaq((f.data as Pergunta[]) ?? []);
    setCarregando(false);
  }, [id, supabase]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial dos dados (assincrona)
    carregar();
  }, [carregar]);

  const executar = async (acao: () => Promise<string | null>, ok: string) => {
    setOcupado(true);
    const erro = await acao();
    setOcupado(false);
    avisar(erro ? "erro" : "ok", erro ?? ok);
    await carregar();
    return !erro;
  };

  const adicionarImagem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgForm.imagem_url) {
      avisar("erro", "Envie uma foto primeiro.");
      return;
    }
    const ok = await executar(
      () => inserirLinha(supabase, "servico_imagens", { servico_id: id, imagem_url: imgForm.imagem_url, legenda: imgForm.legenda.trim(), ordem: imagens.length + 1 }),
      "Foto adicionada. Já está no site."
    );
    if (ok) setImgForm({ aberto: false, imagem_url: "", legenda: "" });
  };

  const salvarPergunta = async (e: React.FormEvent) => {
    e.preventDefault();
    const dados = { pergunta: faqForm.pergunta.trim(), resposta: faqForm.resposta.trim() };
    const ok = faqForm.editando === "nova"
      ? await executar(() => inserirLinha(supabase, "servico_faq", { ...dados, servico_id: id, ordem: faq.length + 1 }), "Pergunta adicionada.")
      : await executar(() => atualizarLinha(supabase, "servico_faq", faqForm.editando as number, dados), "Pergunta salva.");
    if (ok) setFaqForm({ editando: null, pergunta: "", resposta: "" });
  };

  if (carregando) return <div className="p-10 text-center text-gray-500">Carregando...</div>;

  if (!servico) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <h2 className="text-2xl font-bold text-matssa-azul mb-6">Serviço não encontrado</h2>
        <button onClick={() => router.push("/admin?aba=servicos")} className="flex items-center gap-2 bg-matssa-azul text-white px-6 py-3 rounded-lg hover:bg-matssa-azul-escuro">
          <ArrowLeft className="w-5 h-5" /> Voltar ao painel
        </button>
      </div>
    );
  }

  const setas = (i: number, total: number, onMover: (de: number, para: number) => void) => (
    <div className="flex">
      <button type="button" onClick={() => onMover(i, i - 1)} disabled={ocupado || i === 0} className="p-2 rounded-l-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30" aria-label="Mover para cima"><ArrowUp className="w-4 h-4" /></button>
      <button type="button" onClick={() => onMover(i, i + 1)} disabled={ocupado || i === total - 1} className="p-2 rounded-r-lg border border-l-0 border-gray-200 hover:bg-gray-50 disabled:opacity-30" aria-label="Mover para baixo"><ArrowDown className="w-4 h-4" /></button>
    </div>
  );

  const inputClasse = "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-matssa-verde outline-none";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-matssa-azul text-white p-4 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <button onClick={() => router.push("/admin?aba=servicos")} className="p-2 hover:bg-white/10 rounded-lg" aria-label="Voltar ao painel">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <IconeServico titulo={servico.titulo} className="w-6 h-6 text-matssa-verde hidden sm:block" />
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold truncate">{servico.titulo}</h1>
            <p className="text-sm text-blue-100">Fotos e perguntas frequentes</p>
          </div>
          <a href={`/servico/${servico.id}`} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-sm flex items-center gap-2">
            <ExternalLink className="w-4 h-4" /> <span className="hidden sm:inline">Ver no site</span>
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6">
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button onClick={() => setAba("imagens")} className={`flex items-center gap-2 px-4 py-3 font-semibold ${aba === "imagens" ? "text-matssa-verde-escuro border-b-2 border-matssa-verde" : "text-gray-600"}`}>
            <ImageIcon className="w-5 h-5" /> Fotos ({imagens.length})
          </button>
          <button onClick={() => setAba("faq")} className={`flex items-center gap-2 px-4 py-3 font-semibold ${aba === "faq" ? "text-matssa-verde-escuro border-b-2 border-matssa-verde" : "text-gray-600"}`}>
            <MessageSquare className="w-5 h-5" /> Perguntas ({faq.length})
          </button>
        </div>

        {aba === "imagens" && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <p className="text-gray-600 text-sm">Fotos de obras e serviços realizados. Aparecem na página do serviço, na ordem abaixo.</p>
              {!imgForm.aberto && (
                <button onClick={() => setImgForm({ aberto: true, imagem_url: "", legenda: "" })} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover font-semibold">
                  <Plus className="w-4 h-4" /> Adicionar foto
                </button>
              )}
            </div>

            {imgForm.aberto && (
              <form onSubmit={adicionarImagem} className="bg-white p-6 rounded-xl shadow-sm border-2 border-matssa-verde space-y-4">
                <h3 className="font-bold text-matssa-azul">Nova foto</h3>
                <EnviarImagem supabase={supabase} pasta={`servicos/${id}`} valor={imgForm.imagem_url} onChange={(url) => setImgForm((f) => ({ ...f, imagem_url: url }))} rotulo="Foto" />
                <div>
                  <label htmlFor="img-legenda" className="block text-sm font-medium text-gray-700 mb-1">Legenda (opcional)</label>
                  <textarea id="img-legenda" value={imgForm.legenda} onChange={(e) => setImgForm({ ...imgForm, legenda: e.target.value })} className={inputClasse} rows={2} placeholder="Ex.: Retrofit do quadro geral - Condomínio X, 2026" />
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={ocupado} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-60">
                    {ocupado ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Salvar foto
                  </button>
                  <button type="button" onClick={() => setImgForm({ aberto: false, imagem_url: "", legenda: "" })} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {imagens.map((img, i) => (
                <div key={img.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.imagem_url} alt={img.legenda || ""} className="w-full sm:w-40 h-40 sm:h-28 object-cover rounded-lg bg-gray-100" />
                  <div className="flex-1 flex flex-col gap-3">
                    <p className="text-gray-700">{img.legenda || <span className="text-gray-400 italic">Sem legenda</span>}</p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {setas(i, imagens.length, (de, para) => {
                        const nova = mover(imagens, de, para);
                        setImagens(nova);
                        executar(() => salvarOrdem(supabase, "servico_imagens", nova), "Ordem salva.");
                      })}
                      <button
                        onClick={() => {
                          const legenda = prompt("Legenda da foto:", img.legenda ?? "");
                          if (legenda !== null) executar(() => atualizarLinha(supabase, "servico_imagens", img.id, { legenda: legenda.trim() }), "Legenda salva.");
                        }}
                        disabled={ocupado}
                        className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-blue-50 text-matssa-azul hover:bg-blue-100"
                      >
                        <Edit2 className="w-4 h-4" /> Legenda
                      </button>
                      <button onClick={() => confirm("Excluir esta foto?") && executar(() => apagarLinha(supabase, "servico_imagens", img.id), "Foto excluída.")} disabled={ocupado} className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-red-50 text-red-600 hover:bg-red-100">
                        <Trash2 className="w-4 h-4" /> Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {imagens.length === 0 && !imgForm.aberto && <p className="text-gray-500 text-center py-8">Nenhuma foto ainda. Fotos reais de obras passam muita confiança!</p>}
            </div>
          </div>
        )}

        {aba === "faq" && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <p className="text-gray-600 text-sm">Dúvidas comuns dos clientes sobre este serviço.</p>
              {faqForm.editando === null && (
                <button onClick={() => setFaqForm({ editando: "nova", pergunta: "", resposta: "" })} className="flex items-center gap-2 bg-matssa-verde-escuro text-white px-4 py-2 rounded-lg hover:bg-matssa-verde-hover font-semibold">
                  <Plus className="w-4 h-4" /> Adicionar pergunta
                </button>
              )}
            </div>

            {faqForm.editando !== null && (
              <form onSubmit={salvarPergunta} className="bg-white p-6 rounded-xl shadow-sm border-2 border-matssa-verde space-y-4">
                <h3 className="font-bold text-matssa-azul">{faqForm.editando === "nova" ? "Nova pergunta" : "Editar pergunta"}</h3>
                <div>
                  <label htmlFor="faq-p" className="block text-sm font-medium text-gray-700 mb-1">Pergunta</label>
                  <input id="faq-p" type="text" value={faqForm.pergunta} onChange={(e) => setFaqForm({ ...faqForm, pergunta: e.target.value })} className={inputClasse} required placeholder="Ex.: De quanto em quanto tempo o SPDA deve ser inspecionado?" />
                </div>
                <div>
                  <label htmlFor="faq-r" className="block text-sm font-medium text-gray-700 mb-1">Resposta</label>
                  <textarea id="faq-r" value={faqForm.resposta} onChange={(e) => setFaqForm({ ...faqForm, resposta: e.target.value })} className={inputClasse} rows={4} required />
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={ocupado} className="flex items-center gap-2 bg-matssa-verde-escuro hover:bg-matssa-verde-hover text-white px-4 py-2 rounded-lg font-semibold disabled:opacity-60">
                    {ocupado ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Salvar
                  </button>
                  <button type="button" onClick={() => setFaqForm({ editando: null, pergunta: "", resposta: "" })} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {faq.map((item, i) => (
                <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="font-bold text-matssa-azul mb-2">{item.pergunta}</h3>
                  <p className="text-gray-600 mb-4 whitespace-pre-line">{item.resposta}</p>
                  <div className="flex flex-wrap gap-2">
                    {setas(i, faq.length, (de, para) => {
                      const nova = mover(faq, de, para);
                      setFaq(nova);
                      executar(() => salvarOrdem(supabase, "servico_faq", nova), "Ordem salva.");
                    })}
                    <button onClick={() => setFaqForm({ editando: item.id, pergunta: item.pergunta, resposta: item.resposta })} disabled={ocupado} className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-blue-50 text-matssa-azul hover:bg-blue-100">
                      <Edit2 className="w-4 h-4" /> Editar
                    </button>
                    <button onClick={() => confirm("Excluir esta pergunta?") && executar(() => apagarLinha(supabase, "servico_faq", item.id), "Pergunta excluída.")} disabled={ocupado} className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm bg-red-50 text-red-600 hover:bg-red-100">
                      <Trash2 className="w-4 h-4" /> Excluir
                    </button>
                  </div>
                </div>
              ))}
              {faq.length === 0 && faqForm.editando === null && <p className="text-gray-500 text-center py-8">Nenhuma pergunta ainda.</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
