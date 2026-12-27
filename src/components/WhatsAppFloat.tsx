import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteContent';

export function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    'Hello Multifix Carrier Recruitment, I would like to connect regarding hiring or job opportunities.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Multifix Carrier Recruitment"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold shadow-lg hover:bg-[#EA580C] transition-colors"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
