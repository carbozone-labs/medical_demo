import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu, Microscope, PhoneCall, X } from 'lucide-react';
import { useLab } from '../../context/LabContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/tests', label: 'Tests & Packages' },
  { to: '/book', label: 'Book Test' },
  { to: '/reports', label: 'Reports' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { labInfo } = useLab();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-xl text-sm font-semibold transition ${
      isActive
        ? 'bg-medical-50 text-medical-700'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition ${
      isActive
        ? 'bg-medical-50 text-medical-700'
        : 'text-slate-700 hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <div className="w-9 h-9 rounded-xl bg-medical-700 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-medical-800 transition">
            <Microscope className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="font-display font-bold text-slate-900 text-base sm:text-lg leading-tight truncate">
              {labInfo.name}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
              <MapPin className="w-3 h-3 text-medical-600 shrink-0" />
              <span className="truncate">{labInfo.location}</span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center px-3 py-2 rounded-xl text-xs font-semibold text-medical-700 bg-medical-50 hover:bg-medical-100 transition"
          >
            Patient Login
          </Link>

          <a
            href={labInfo.phoneHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold shadow-sm transition"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 active:scale-95 transition"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={mobileLinkClass}
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass}
            >
              <span>Patient Login</span>
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
