import { Building2, Mail, Phone, MapPin } from "lucide-react";
import { formatarTelefone, linkLigar, linkWhatsapp, type Contato } from "@/utils/contato";

const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

export default function SiteFooter({ contato, texto, responsavel }: { contato: Contato; texto: React.ReactNode; responsavel: React.ReactNode }) {
  return (
    <footer className="bg-matssa-noite text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-matssa-branco.webp" alt="MATSSA Soluções Sustentáveis" width={220} height={88} className="h-16 w-auto mb-6" />
            <p className="text-gray-400 max-w-sm">{texto}</p>
            {contato.instagram && (
              <a href={contato.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-gray-300 hover:text-matssa-verde" aria-label="Instagram da MATSSA">
                <Instagram className="w-5 h-5" /> Instagram
              </a>
            )}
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
              {contato.escritorio && (
                <li>
                  <a href={linkLigar(contato.escritorio)} className="flex items-center gap-3 hover:text-matssa-verde">
                    <Building2 className="w-4 h-4 flex-shrink-0 text-matssa-verde" /> {formatarTelefone(contato.escritorio)} (escritório)
                  </a>
                </li>
              )}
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
          <p className="mb-2 text-gray-300">{responsavel}</p>
          <p>&copy; {new Date().getFullYear()} MATSSA Soluções Sustentáveis. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
