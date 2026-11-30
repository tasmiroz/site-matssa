import { Mail, Phone, MapPin } from "lucide-react";
import { formatarTelefone, linkWhatsapp, type Contato } from "@/utils/contato";

export default function SiteFooter({ contato }: { contato: Contato }) {
  return (
    <footer className="bg-matssa-noite text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-matssa-branco.webp" alt="MATSSA Soluções Sustentáveis" width={220} height={88} className="h-16 w-auto mb-6" />
            <p className="text-gray-400 max-w-sm">Energia que economiza e valoriza. Soluções completas em eficiência energética e manutenção elétrica.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={`mailto:${contato.email}`} className="flex items-center gap-3 hover:text-matssa-verde break-all">
                  <Mail className="w-4 h-4 flex-shrink-0 text-matssa-verde" /> {contato.email}
                </a>
              </li>
              <li>
                <a href={linkWhatsapp(contato.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-matssa-verde">
                  <Phone className="w-4 h-4 flex-shrink-0 text-matssa-verde" /> {formatarTelefone(contato.whatsapp)}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Localização</h4>
            <p className="text-sm text-gray-400 mb-2 flex gap-3">
              <MapPin className="w-4 h-4 flex-shrink-0 text-matssa-verde mt-0.5" /> {contato.endereco}
            </p>
            <p className="text-xs text-matssa-cinza">CNPJ: {contato.cnpj}</p>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm text-matssa-cinza">
          <p>&copy; {new Date().getFullYear()} MATSSA Soluções Sustentáveis. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
