import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    `ASC ${BRAND_CONFIG.name}, Waxaan rabaa Dharka kariska ah / rinjiga ee faafaahin ma isiin kartaa.`
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DHAAN TEXTILE on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-gold-400/50 bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-navy-800 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-gold-500 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
      </span>
      <MessageCircle className="h-5 w-5 text-gold-400 dark:text-navy-950" />
      <span className="hidden sm:inline">Whatsapp</span>
    </a>
  );
}
