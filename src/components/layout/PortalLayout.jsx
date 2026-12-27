import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardList,
  LogOut,
  Microscope,
  Shield,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { useLab } from '../../context/LabContext';

const ROLE_META = {
  reception: {
    label: 'Receptionist',
    path: '/reception',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: ClipboardList,
  },
  doctor: {
    label: 'Pathologist / Doctor',
    path: '/doctor',
    badgeClass: 'bg-medical-50 text-medical-800 border-medical-200',
    icon: Stethoscope,
  },
  admin: {
    label: 'Lab Admin',
    path: '/admin',
    badgeClass: 'bg-purple-50 text-purple-800 border-purple-200',
    icon: Shield,
  },
};

export default function PortalLayout({ title, subtitle, children }) {
  const { authRole, loginAs, logout, labInfo } = useLab();
  const navigate = useNavigate();
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const meta = ROLE_META[authRole] || ROLE_META.reception;
  const RoleIcon = meta.icon;

  const handleSwitchRole = (targetRole) => {
    loginAs(targetRole);
    setSwitcherOpen(false);
    navigate(ROLE_META[targetRole].path);
  };

  const handleLogout = () => {
    logout();
    navigate('/staff-portal');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Portal Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Brand + Demo Badge */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-medical-700 text-white flex items-center justify-center shrink-0">
              <Microscope className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-display font-bold text-slate-900 text-sm sm:text-base truncate">
                  {labInfo.name} Portal
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                  Demo Preview Data
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${meta.badgeClass}`}
                >
                  <RoleIcon className="w-3 h-3" />
                  {meta.label}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Switch Role, Public Site, Logout */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Switch Role Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSwitcherOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-semibold transition"
              >
                <UserCheck className="w-3.5 h-3.5 text-medical-700" />
                <span>Switch Role</span>
              </button>

              {switcherOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-lg p-1.5 z-50">
                  {Object.entries(ROLE_META).map(([key, item]) => {
                    const Icon = item.icon;
                    const active = authRole === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSwitchRole(key)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-semibold transition ${
                          active
                            ? 'bg-medical-50 text-medical-800'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Public Website</span>
              <span className="sm:hidden">Public Site</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {(title || subtitle) && (
          <div className="mb-6">
            {title && (
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                {title}
              </h1>
            )}
            {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
