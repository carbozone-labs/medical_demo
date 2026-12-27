import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { useLab } from '../../context/LabContext';

export default function MobileBottomBar() {
  const { labInfo } = useLab();

  return (
    <nav
      aria-label="Quick mobile actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2.5">
        <a
          href={labInfo.phoneHref}
          className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-medical-700 active:bg-medical-800 text-white font-semibold text-sm transition"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call</span>
        </a>
        <Link
          to="/book"
          className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl bg-whatsapp-600 active:bg-whatsapp-700 text-white font-semibold text-sm transition"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Book on WhatsApp</span>
        </Link>
      </div>
    </nav>
  );
}
