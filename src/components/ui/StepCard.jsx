import { FileText, ShieldCheck, TestTube2 } from 'lucide-react';

const ICON_MAP = {
  testTube: TestTube2,
  shield: ShieldCheck,
  fileText: FileText,
};

export default function StepCard({ step, title, description, icon }) {
  const Icon = ICON_MAP[icon] || TestTube2;
  const isFinal = step === 3;

  return (
    <div className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
      <div
        className={`w-10 h-10 rounded-full text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm ${
          isFinal ? 'bg-whatsapp-600' : 'bg-medical-700'
        }`}
      >
        {step}
      </div>
      <div>
        <div className="flex items-center gap-1.5 font-display font-bold text-slate-900 text-base">
          <Icon className={`w-4 h-4 ${isFinal ? 'text-whatsapp-600' : 'text-medical-600'}`} />
          <span>
            Step {step}: {title}
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
