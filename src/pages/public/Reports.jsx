import { MessageCircle } from 'lucide-react';
import { REPORT_STEPS } from '../../data/demoData';
import { useLab } from '../../context/LabContext';
import StepCard from '../../components/ui/StepCard';
import FaqAccordion from '../../components/ui/FaqAccordion';

export default function Reports() {
  const { labInfo, faqs, buildLabWhatsAppUrl } = useLab();

  const reportStatusUrl = buildLabWhatsAppUrl(
    `Hello ${labInfo.name}, I would like to check the status of my lab report.`
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-10">
      {/* 3-Step Report Process */}
      <section>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
          Report Kaise Milegi?
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Fast, reliable sample testing with digital PDF reports on WhatsApp.
        </p>

        <div className="mt-6 space-y-3.5">
          {REPORT_STEPS.map((item) => (
            <StepCard key={item.step} {...item} />
          ))}
        </div>

        <div className="mt-6">
          <a
            href={reportStatusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 active:scale-[0.98] text-white font-semibold text-base shadow-sm transition"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Ask Report Status on WhatsApp</span>
          </a>
        </div>
      </section>

      <hr className="border-slate-100" />

      {/* Full FAQ Accordion */}
      <section>
        <div className="mb-5">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Answers to be confirmed by lab
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <FaqAccordion
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
