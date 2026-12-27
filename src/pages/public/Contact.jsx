import { Clock, MapPin, MessageCircle, Navigation, PhoneCall } from 'lucide-react';
import { useLab } from '../../context/LabContext';

export default function Contact() {
  const { labInfo, buildLabWhatsAppUrl } = useLab();

  const whatsappUrl = buildLabWhatsAppUrl(
    `Hello ${labInfo.name}, I would like to confirm lab timings and location.`
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      <div>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
          Contact &amp; Location
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Visit {labInfo.name} ({labInfo.location}) or reach out directly on Call / WhatsApp.
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Opening Hours */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 font-display font-bold text-slate-900">
              <Clock className="w-5 h-5 text-medical-600" />
              <span>Opening Hours</span>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              {labInfo.timingsNote}
            </span>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            {labInfo.timings.map((slot) => (
              <li key={slot.day} className="flex justify-between gap-3">
                <span className="text-slate-500">{slot.day}:</span>
                <span className="font-semibold text-slate-900">{slot.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Address */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-slate-900 mb-2">
              <MapPin className="w-5 h-5 text-medical-600" />
              <span>Lab Address</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{labInfo.address}</p>
          </div>
          <p className="mt-3 text-xs text-slate-500">Phone: {labInfo.phoneDisplay}</p>
        </div>
      </div>

      {/* Direct Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={labInfo.phoneHref}
          className="flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-2xl bg-medical-700 hover:bg-medical-800 active:scale-[0.98] text-white font-semibold text-sm sm:text-base shadow-sm transition"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-2xl bg-whatsapp-600 hover:bg-whatsapp-700 active:scale-[0.98] text-white font-semibold text-sm sm:text-base shadow-sm transition"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={labInfo.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200/80 active:scale-[0.98] text-slate-800 font-semibold text-sm sm:text-base transition"
        >
          <Navigation className="w-4 h-4 shrink-0 text-medical-700" />
          <span>Get Directions</span>
        </a>
      </div>

      {/* Embedded Google Map */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
        <iframe
          title="Demo Pathology Lab Location Map"
          src={labInfo.mapsEmbedUrl}
          className="w-full h-72 sm:h-80 border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
