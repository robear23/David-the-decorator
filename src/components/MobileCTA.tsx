import { Phone } from "lucide-react";

export default function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-brand-200 p-3 flex gap-3 pb-safe shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)]">
      <a
        href="tel:+447542035841"
        className="flex-1 flex items-center justify-center gap-2 bg-brand-800 text-white py-4 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform"
      >
        <Phone size={20} />
        Call Now
      </a>
      <a
        href="https://wa.me/447542035841"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
        WhatsApp
      </a>
    </div>
  );
}
