import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FileCheck2,
  Home as HomeIcon,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { REPORT_STEPS } from '../../data/demoData';
import { useLab } from '../../context/LabContext';
import TestCard from '../../components/ui/TestCard';
import StepCard from '../../components/ui/StepCard';
import FaqAccordion from '../../components/ui/FaqAccordion';

export default function Home() {
  const { tests, labInfo, faqs, buildLabWhatsAppUrl } = useLab();

  const featuredTests = tests.filter((t) => t.featured).slice(0, 5);
  const displayTests = featuredTests.length > 0 ? featuredTests : tests.slice(0, 5);
  const miniFaqs = faqs.slice(0, 3);
  const quickWhatsAppUrl = buildLabWhatsAppUrl(
    `Hello ${labInfo.name}, I would like to enquire about a blood test / home collection.`
  );

  return (
    <div className="max-w-5xl mx-auto px-4">
      {/* Hero Section */}
      <section className="pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div className="p-5 sm:p-8 rounded-3xl glass-panel">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-medical-200/80 text-medical-800 text-xs font-semibold mb-4 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-medical-600" />
            <span>{labInfo.location}</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight">
            {labInfo.name}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
            {labInfo.tagline}
          </p>

          {/* Prominent Side-by-Side CTAs */}
          <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <a
              href={labInfo.phoneHref}
              className="flex items-center justify-center gap-2 min-h-[52px] sm:min-w-[180px] px-5 py-3.5 rounded-2xl glass-btn-primary font-semibold text-base"
            >
              <PhoneCall className="w-5 h-5 shrink-0" />
              <span>Call Now</span>
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-[52px] sm:min-w-[180px] px-5 py-3.5 rounded-2xl glass-btn-whatsapp font-semibold text-base"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/75 border border-white/80 text-slate-800 text-xs sm:text-sm font-medium shadow-sm">
              <FileCheck2 className="w-4 h-4 text-medical-600" />
              <span>Same-day reports</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/75 border border-white/80 text-slate-800 text-xs sm:text-sm font-medium shadow-sm">
              <HomeIcon className="w-4 h-4 text-medical-600" />
              <span>Home collection available</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/75 border border-white/80 text-slate-800 text-xs sm:text-sm font-medium shadow-sm">
              <ShieldCheck className="w-4 h-4 text-medical-600" />
              <span>Hygienic testing</span>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-slate-100" />

      {/* Featured Tests Preview */}
      <section className="py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold uppercase tracking-wide mb-1.5">
              Sample List — Demo Prices
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              Popular Tests &amp; Packages
            </h2>
          </div>

          <Link
            to="/tests"
            className="inline-flex items-center gap-1 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <span>View All Tests</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {displayTests.map((test) => (
            <TestCard key={test.id} test={test} compact />
          ))}
        </div>

        <div className="mt-5">
          <Link
            to="/tests"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl glass-panel hover:bg-white/85 text-slate-800 font-semibold text-sm transition"
          >
            <span>View All Tests</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <hr className="border-slate-100" />

      {/* Quick 3-Step Report Process */}
      <section className="py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              Report Kaise Milegi?
            </h2>
            <p className="text-sm text-slate-500 mt-1">Simple 3-step testing &amp; report delivery</p>
          </div>
          <Link
            to="/reports"
            className="inline-flex items-center gap-1 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <span>Report Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {REPORT_STEPS.map((item) => (
            <StepCard key={item.step} {...item} />
          ))}
        </div>
      </section>

      <hr className="border-slate-100" />

      {/* Mini FAQ Preview & Location Link */}
      <section className="py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              Common Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">Answers to be confirmed by lab</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <MapPin className="w-4 h-4" />
            <span>Timings &amp; Location</span>
          </Link>
        </div>

        <div className="space-y-3">
          {miniFaqs.map((faq) => (
            <FaqAccordion key={faq.id} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/reports"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <span>View All FAQs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-slate-300">•</span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <span>Visit Lab / Map</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
