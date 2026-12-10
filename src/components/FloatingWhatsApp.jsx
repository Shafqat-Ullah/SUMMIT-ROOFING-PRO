import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.businessName}, I'd like to request a free roofing estimate in Dallas, TX.`
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Summit Roofing Pro on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 bg-[#FFD500] hover:bg-[#E6BF00] text-[#111111] font-bold px-4 py-3.5 rounded-full shadow-2xl border-2 border-[#111111] transition-all duration-300 hover:scale-105 animate-pulse-subtle"
    >
      <MessageCircle className="w-6 h-6 fill-[#111111]/10" />
      <span className="hidden sm:inline text-sm tracking-tight">WhatsApp Estimate</span>
    </a>
  );
}
