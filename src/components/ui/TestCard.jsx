import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function TestCard({ test, compact = false }) {
  const isFastingNeeded = test.fasting.toLowerCase().includes('needed');

  return (
    <div
      className={`flex flex-col justify-between gap-4 p-4 sm:p-5 rounded-2xl border transition ${
        test.popular
          ? 'bg-medical-50/70 border-medical-200 hover:border-medical-300'
          : 'bg-slate-50 border-slate-200/80 hover:border-medical-200'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {test.popular && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-medical-700 bg-medical-100 px-2 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Popular
            </span>
          )}
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
              isFastingNeeded
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {test.fasting}
          </span>
        </div>

        <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg leading-snug">
          {test.name}
        </h3>

        {!compact && test.description && (
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{test.description}</p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200/60">
        <div>
          <span className="font-display font-bold text-lg text-medical-700">{test.price}</span>
          <span className="ml-1.5 text-[11px] text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200">
            Approx. / Demo
          </span>
        </div>

        <Link
          to={`/book?test=${encodeURIComponent(test.name)}`}
          className={`shrink-0 min-h-[44px] px-4 py-2 rounded-xl font-semibold text-sm inline-flex items-center gap-1.5 active:scale-[0.97] transition ${
            test.popular
              ? 'bg-medical-700 text-white hover:bg-medical-800 shadow-sm'
              : 'bg-white border border-medical-600 text-medical-700 hover:bg-medical-700 hover:text-white'
          }`}
        >
          <span>Book</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
