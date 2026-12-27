import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardList,
  Lock,
  Mail,
  Microscope,
  Shield,
  Stethoscope,
} from 'lucide-react';
import { useLab } from '../../context/LabContext';

const DEMO_ROLES = [
  {
    role: 'reception',
    title: 'Login as Receptionist',
    subtitle: 'Manage WhatsApp & walk-in bookings, sample collection status.',
    path: '/reception',
    icon: ClipboardList,
    accent: 'border-sky-200 hover:border-sky-400 bg-sky-50/60',
    iconBg: 'bg-sky-600 text-white',
  },
  {
    role: 'doctor',
    title: 'Login as Doctor (Pathologist)',
    subtitle: 'Review test values, add remarks, approve & sign lab reports.',
    path: '/doctor',
    icon: Stethoscope,
    accent: 'border-medical-200 hover:border-medical-400 bg-medical-50/60',
    iconBg: 'bg-medical-700 text-white',
  },
  {
    role: 'admin',
    title: 'Login as Admin',
    subtitle: 'View KPIs, manage tests/prices, lab timings, and FAQs.',
    path: '/admin',
    icon: Shield,
    accent: 'border-purple-200 hover:border-purple-400 bg-purple-50/60',
    iconBg: 'bg-purple-700 text-white',
  },
];

export default function StaffLogin() {
  const { loginAs, labInfo } = useLab();
  const navigate = useNavigate();

  const [email, setEmail] = useState('reception@demolab.example');
  const [password, setPassword] = useState('demo1234');
  const [selectedRole, setSelectedRole] = useState('reception');

  const handleDemoLogin = (role, path) => {
    loginAs(role);
    navigate(path);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const target = DEMO_ROLES.find((r) => r.role === selectedRole) || DEMO_ROLES[0];
    handleDemoLogin(target.role, target.path);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center px-4 py-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        {/* Back link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-medical-800 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Website</span>
          </Link>
        </div>

        {/* Header */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-medical-700 text-white flex items-center justify-center mx-auto shadow-sm mb-3">
            <Microscope className="w-6 h-6" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            {labInfo.name} — Staff Portal
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sign in or use one-tap Demo Mode below to preview any staff role.
          </p>
        </div>

        {/* 1-Tap Demo Mode Cards */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Quick Demo Mode (1-Tap)
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              No backend required
            </span>
          </div>

          {DEMO_ROLES.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => handleDemoLogin(item.role, item.path)}
                className={`w-full text-left p-4 rounded-2xl border transition active:scale-[0.99] flex items-start gap-3.5 shadow-sm ${item.accent}`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-slate-900 text-sm sm:text-base">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Standard Email/Password Form (for realism) */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h2 className="font-display font-bold text-sm text-slate-800 mb-3">
            Standard Staff Sign In (Demo)
          </h2>
          <form onSubmit={handleFormSubmit} className="space-y-3">
            <div>
              <label htmlFor="staff-email" className="block text-xs font-semibold text-slate-600 mb-1">
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="staff-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="staff-pass" className="block text-xs font-semibold text-slate-600 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="staff-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor="staff-role" className="block text-xs font-semibold text-slate-600 mb-1">
                Role
              </label>
              <select
                id="staff-role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-medical-600"
              >
                <option value="reception">Receptionist</option>
                <option value="doctor">Doctor / Pathologist</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-medical-700 hover:bg-medical-800 text-white font-semibold text-sm transition"
            >
              Sign In to Portal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
