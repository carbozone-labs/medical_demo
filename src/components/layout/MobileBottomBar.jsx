import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { useLab } from '../../context/LabContext';

export default function MobileBottomBar() {
  const { labInfo } = useLab();

  return (
    <nav
      aria-label="Quick mobile actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 glass-bottom-bar px-3 py-2.5"
    >
      <div className="max-w-md mx-auto grid grid-cols-2 gap-2.5">
        <a
          href={labInfo.phoneHref}
          className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl glass-btn-primary font-semibold text-sm"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call</span>
        </a>
        <Link
          to="/book"
          className="flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl glass-btn-whatsapp font-semibold text-sm"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Book on WhatsApp</span>
        </Link>
      </div>
    </nav>
  );
}
