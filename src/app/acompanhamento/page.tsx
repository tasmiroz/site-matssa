import Link from "next/link";
import { HardHat, ArrowLeft, Wrench } from "lucide-react";

export default function AcompanhamentoPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 text-center">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
          <HardHat className="w-12 h-12 text-yellow-600" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-4">
          Área em Construção
        </h1>
        
        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          Estamos desenvolvendo o sistema de <strong>Acompanhamento de Obra em Tempo Real</strong>. 
          Em breve, você poderá fazer login aqui para ver fotos, cronograma e relatórios do seu projeto.
        </p>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-bold text-[#1e3a5f] mb-3 flex items-center gap-2">
            <Wrench className="w-5 h-5" /> O que estará disponível em breve:
          </h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="flex items-center gap-2">✅ Cronograma interativo do seu projeto</li>
            <li className="flex items-center gap-2">✅ Galeria de fotos semanais da obra</li>
            <li className="flex items-center gap-2">✅ Downloads de laudos e notas fiscais</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="flex items-center justify-center gap-2 bg-[#1e3a5f] hover:bg-[#152a45] text-white px-8 py-3 rounded-xl font-semibold transition-all">
            <ArrowLeft className="w-5 h-5" /> Voltar ao Site
          </Link>
          <a href="https://wa.me/5586999999999" target="_blank" className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold transition-all">
            Falar com um Engenheiro
          </a>
        </div>
      </div>
    </main>
  );
}