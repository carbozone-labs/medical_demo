import { Link } from 'react-router-dom';
import { Clock, MapPin, Microscope, User } from 'lucide-react';
import { useLab } from '../../context/LabContext';

export default function Footer() {
  const { labInfo } = useLab();

  return (
    <footer className="glass-nav border-t border-white/70 border-b-0 mt-12">
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-slate-900 text-base">
              <div className="w-7 h-7 rounded-lg bg-medical-700 text-white flex items-center justify-center">
                <Microscope className="w-4 h-4" />
              </div>
              <span>{labInfo.name}</span>
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-medical-600 shrink-0 mt-0.5" />
              <span>{labInfo.address}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-slate-900 text-sm mb-2.5">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-y-1.5 gap-x-4 text-xs font-medium text-slate-600">
              <li>
                <Link to="/" className="hover:text-medical-700 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tests" className="hover:text-medical-700 transition">
                  Tests &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-medical-700 transition">
                  Book a Test
                </Link>
              </li>
              <li>
                <Link to="/reports" className="hover:text-medical-700 transition">
                  Reports &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-medical-700 transition">
                  Contact &amp; Map
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-medical-700 hover:text-medical-800 transition"
                >
                  <User className="w-3 h-3" />
                  <span>Patient Login</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <div className="flex items-center gap-1.5 font-display font-bold text-slate-900 text-sm mb-2.5">
              <Clock className="w-4 h-4 text-medical-600" />
              <span>Timings ({labInfo.timingsNote})</span>
            </div>
            <ul className="space-y-1 text-xs text-slate-600">
              {labInfo.timings.map((slot) => (
                <li key={slot.day} className="flex justify-between gap-2 max-w-[220px]">
                  <span className="text-slate-500">{slot.day}:</span>
                  <span className="font-semibold text-slate-700">{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-5 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed">
            {labInfo.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
