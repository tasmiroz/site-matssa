"use client";
import { ArrowUp, ArrowDown, Eye, EyeOff, Edit2, Trash2 } from "lucide-react";

// Botões comuns das listas de serviços e empresas
export function BotoesItem({
  indice, total, ativo, onSubir, onDescer, onAlternar, onEditar, onExcluir, ocupado, extra,
}: {
  indice: number; total: number; ativo: boolean; ocupado?: boolean;
  onSubir: () => void; onDescer: () => void; onAlternar: () => void; onEditar: () => void; onExcluir: () => void;
  extra?: React.ReactNode;
}) {
  const base = "flex items-center gap-1 px-3 py-2 rounded-lg text-sm disabled:opacity-40";
  return (
    <div className="flex flex-wrap gap-2">
      <div className="flex">
        <button type="button" onClick={onSubir} disabled={ocupado || indice === 0} className="p-2 rounded-l-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30" aria-label="Mover para cima" title="Mover para cima">
          <ArrowUp className="w-4 h-4" />
        </button>
        <button type="button" onClick={onDescer} disabled={ocupado || indice === total - 1} className="p-2 rounded-r-lg border border-l-0 border-gray-200 hover:bg-gray-50 disabled:opacity-30" aria-label="Mover para baixo" title="Mover para baixo">
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
      <button type="button" onClick={onAlternar} disabled={ocupado} className={`${base} ${ativo ? "bg-matssa-verde-claro text-matssa-verde-escuro hover:bg-[#e2f0d0]" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`} title={ativo ? "Clique para esconder do site" : "Clique para mostrar no site"}>
        {ativo ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />} {ativo ? "Visível" : "Escondido"}
      </button>
      <button type="button" onClick={onEditar} disabled={ocupado} className={`${base} bg-blue-50 text-matssa-azul hover:bg-blue-100`}>
        <Edit2 className="w-4 h-4" /> Editar
      </button>
      {extra}
      <button type="button" onClick={onExcluir} disabled={ocupado} className={`${base} bg-red-50 text-red-600 hover:bg-red-100`}>
        <Trash2 className="w-4 h-4" /> Excluir
      </button>
    </div>
  );
}

export function mover<T>(lista: T[], de: number, para: number): T[] {
  const nova = [...lista];
  const [item] = nova.splice(de, 1);
  nova.splice(para, 0, item);
  return nova;
}
