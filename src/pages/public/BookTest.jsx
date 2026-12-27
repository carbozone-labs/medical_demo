import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  ExternalLink,
  Home,
  MessageCircle,
} from 'lucide-react';
import { TIME_SLOTS } from '../../data/demoData';
import { useLab } from '../../context/LabContext';

export default function BookTest() {
  const { tests, labInfo, addBooking, buildLabWhatsAppUrl } = useLab();
  const [searchParams] = useSearchParams();
  const initialTestParam = searchParams.get('test') || '';

  const testOptions = useMemo(
    () => [...tests.map((t) => t.name), 'Other / Multiple Tests'],
    [tests]
  );

  const matchedTest = testOptions.find(
    (option) => option.toLowerCase() === initialTestParam.toLowerCase()
  );

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTest, setSelectedTest] = useState(matchedTest || testOptions[0]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [homeCollection, setHomeCollection] = useState('Yes');
  const [addressNote, setAddressNote] = useState('');
  const [nameError, setNameError] = useState(false);
  const [submittedPreview, setSubmittedPreview] = useState(null);

  useEffect(() => {
    if (matchedTest) {
      setSelectedTest(matchedTest);
    }
  }, [matchedTest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = patientName.trim();

    if (!trimmedName) {
      setNameError(true);
      return;
    }

    const createdBooking = addBooking({
      patientName: trimmedName,
      phone,
      testName: selectedTest,
      timeSlot,
      homeCollection,
      addressNote: homeCollection === 'Yes' ? addressNote : '',
    });

    const lines = [
      `Hello ${labInfo.name}, I want to book a test.`,
      `Name: ${trimmedName}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Test: ${selectedTest}`,
      `Time: ${timeSlot}`,
      `Home Collection: ${homeCollection}`,
      homeCollection === 'Yes' && addressNote.trim()
        ? `Address / Area: ${addressNote.trim()}`
        : null,
    ].filter(Boolean);

    const message = lines.join('\n');
    const whatsappUrl = buildLabWhatsAppUrl(message);

    setSubmittedPreview({
      bookingId: createdBooking.id,
      message,
      whatsappUrl,
    });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      <div className="p-5 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-9 h-9 rounded-xl bg-medical-100 text-medical-700 flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Book a Test
          </h1>
        </div>
        <p className="text-sm text-slate-600 mb-6">
          Fill in your details below to generate a pre-filled booking message on WhatsApp.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Patient Name */}
          <div>
            <label htmlFor="patient-name" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Patient Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="patient-name"
              type="text"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                if (e.target.value.trim()) setNameError(false);
              }}
              placeholder="e.g., Patient Name (Demo)"
              autoComplete="name"
              required
              className={`w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition text-base ${
                nameError
                  ? 'border-rose-500 focus:ring-rose-500'
                  : 'border-slate-300 focus:ring-medical-600 focus:border-medical-600'
              }`}
            />
            {nameError && (
              <p className="mt-1.5 text-xs font-medium text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Please enter the patient&apos;s name before sending.</span>
              </p>
            )}
          </div>

          {/* Phone Number (Optional) */}
          <div>
            <label htmlFor="patient-phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              id="patient-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 99999 XXXXX"
              autoComplete="tel"
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-600 focus:border-medical-600 transition text-base"
            />
          </div>

          {/* Select Test / Package */}
          <div>
            <label htmlFor="test-select" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Select Test / Package
            </label>
            <div className="relative">
              <select
                id="test-select"
                value={selectedTest}
                onChange={(e) => setSelectedTest(e.target.value)}
                className="w-full min-h-[48px] px-4 py-3 pr-10 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-medical-600 focus:border-medical-600 transition text-base appearance-none"
              >
                {testOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-5 h-5 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Preferred Time Slot */}
          <div>
            <label htmlFor="time-slot" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Preferred Time Slot
            </label>
            <div className="relative">
              <select
                id="time-slot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full min-h-[48px] px-4 py-3 pr-10 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-medical-600 focus:border-medical-600 transition text-base appearance-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              <Clock className="w-5 h-5 text-slate-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Home Collection Chahiye? */}
          <div>
            <span className="block text-sm font-semibold text-slate-700 mb-2">
              Home Collection Chahiye?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="homeCollection"
                  value="Yes"
                  checked={homeCollection === 'Yes'}
                  onChange={() => setHomeCollection('Yes')}
                  className="sr-only"
                />
                <div
                  className={`flex items-center gap-2.5 min-h-[48px] px-4 py-3 rounded-xl border font-medium text-sm transition ${
                    homeCollection === 'Yes'
                      ? 'border-medical-600 bg-medical-50 text-medical-800'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Yes, Home Collection</span>
                </div>
              </label>

              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="homeCollection"
                  value="No"
                  checked={homeCollection === 'No'}
                  onChange={() => setHomeCollection('No')}
                  className="sr-only"
                />
                <div
                  className={`flex items-center gap-2.5 min-h-[48px] px-4 py-3 rounded-xl border font-medium text-sm transition ${
                    homeCollection === 'No'
                      ? 'border-medical-600 bg-medical-50 text-medical-800'
                      : 'border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>No, I&apos;ll visit the lab</span>
                </div>
              </label>
            </div>
          </div>

          {/* Conditional Address / Area Note */}
          {homeCollection === 'Yes' && (
            <div>
              <label
                htmlFor="address-note"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Address / Area Note{' '}
                <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                id="address-note"
                rows={3}
                value={addressNote}
                onChange={(e) => setAddressNote(e.target.value)}
                placeholder="e.g., Main Road, Landmark, Your Area"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-medical-600 focus:border-medical-600 transition text-sm sm:text-base"
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full min-h-[54px] mt-2 px-5 py-3.5 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 active:scale-[0.99] text-white font-bold text-base shadow-sm flex items-center justify-center gap-2 transition"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Send Booking on WhatsApp</span>
          </button>
        </form>

        {/* Inline Preview / Confirmation */}
        {submittedPreview && (
          <div className="mt-5 p-4 rounded-2xl bg-white border border-whatsapp-500/40 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-whatsapp-700 font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Booking {submittedPreview.bookingId} saved &amp; WhatsApp message ready!
              </span>
            </div>
            <pre className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {submittedPreview.message}
            </pre>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <a
                href={submittedPreview.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-whatsapp-700 hover:underline"
              >
                <span>Open WhatsApp link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <Link
                to="/login"
                className="inline-flex items-center gap-1 text-xs font-semibold text-medical-700 hover:underline"
              >
                <span>Track Status in Patient Login</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
