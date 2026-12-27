import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ question, answer, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full min-h-[52px] px-4 py-3.5 text-left flex items-center justify-between gap-3 font-semibold text-slate-900 text-sm sm:text-base hover:bg-slate-100/70 transition"
      >
        <span>{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-4 pb-4 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
