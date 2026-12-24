import { createElement } from "react";
import { Zap, CloudLightning, Droplets, Flame, Sun, Lightbulb, PlugZap, BatteryCharging, Factory, FileCheck2, CircuitBoard, DraftingCompass, type LucideIcon } from "lucide-react";

// Escolhe um ícone pelo título do serviço; serviços novos caem no raio (Zap)
const regras: [RegExp, LucideIcon][] = [
  [/projeto|\bbim\b/i, DraftingCompass],
  [/laudo/i, FileCheck2],
  [/quadro|painel|pain[eé]is/i, CircuitBoard],
  [/spda|para-?raio/i, CloudLightning],
  [/bomba|hidr/i, Droplets],
  [/inc[eê]ndio|sprinkler|hidrante/i, Flame],
  [/solar|fotovolt/i, Sun],
  [/efici[eê]ncia|automa|led|ilumina/i, Lightbulb],
  [/mobilidade|ve[ií]culo|wallbox|carreg/i, PlugZap],
  [/bess|bateria|armazen/i, BatteryCharging],
  [/subesta|transformador/i, Factory],
];

function iconeDoServico(titulo: string): LucideIcon {
  return regras.find(([re]) => re.test(titulo))?.[1] ?? Zap;
}

export function IconeServico({ titulo, className }: { titulo: string; className?: string }) {
  return createElement(iconeDoServico(titulo), { className, "aria-hidden": true });
}
