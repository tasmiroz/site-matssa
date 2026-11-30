"use client";
import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

type TipoAviso = "ok" | "erro";
type Aviso = { id: number; tipo: TipoAviso; texto: string };

const AvisoContext = createContext<(tipo: TipoAviso, texto: string) => void>(() => {});

// Mensagens "Salvo ✓" / erro no canto da tela
export function AvisoProvider({ children }: { children: React.ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);

  const avisar = useCallback((tipo: TipoAviso, texto: string) => {
    const id = Date.now() + Math.random();
    setAvisos((a) => [...a, { id, tipo, texto }]);
    setTimeout(() => setAvisos((a) => a.filter((x) => x.id !== id)), tipo === "erro" ? 8000 : 3500);
  }, []);

  return (
    <AvisoContext.Provider value={avisar}>
      {children}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] flex flex-col gap-2 w-[min(92vw,26rem)]" aria-live="polite">
        {avisos.map((a) => (
          <div
            key={a.id}
            role={a.tipo === "erro" ? "alert" : "status"}
            className={`flex items-start gap-3 px-4 py-3 rounded-xl shadow-2xl text-sm font-medium ${a.tipo === "ok" ? "bg-matssa-noite text-white" : "bg-red-600 text-white"}`}
          >
            {a.tipo === "ok" ? <CheckCircle2 className="w-5 h-5 text-matssa-verde flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
            <span className="flex-1">{a.texto}</span>
            <button onClick={() => setAvisos((x) => x.filter((y) => y.id !== a.id))} aria-label="Fechar aviso">
              <X className="w-4 h-4 opacity-70" />
            </button>
          </div>
        ))}
      </div>
    </AvisoContext.Provider>
  );
}

export const useAviso = () => useContext(AvisoContext);
