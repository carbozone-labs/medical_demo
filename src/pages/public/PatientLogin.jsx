import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, KeyRound, Phone, ShieldCheck, User } from 'lucide-react';
import { useLab } from '../../context/LabContext';

export default function PatientLogin() {
  const { labInfo, loginPatient } = useLab();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('9999900105');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.trim() !== '1234') {
      setError('Invalid OTP. Please enter demo OTP 1234.');
      return;
    }
    setError('');
    loginPatient({ phone, isDemo: false });
    navigate('/my-reports');
  };

  const handleDemoPatientLogin = () => {
    loginPatient({ phone: '9999900105', isDemo: true });
    navigate('/my-reports');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-medical-800 mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="p-5 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-medical-700 text-white flex items-center justify-center mx-auto shadow-sm mb-3">
            <User className="w-6 h-6" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">Patient Login</h1>
          <p className="mt-1 text-sm text-slate-600">
            View your booked tests, sample status, and lab reports at {labInfo.name}.
          </p>
        </div>

        {/* 1-Tap Demo Patient Login */}
        <button
          type="button"
          onClick={handleDemoPatientLogin}
          className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-medical-700 hover:bg-medical-800 active:scale-[0.99] text-white font-bold text-base shadow-sm flex items-center justify-center gap-2 transition"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Demo Patient Login (1-Tap)</span>
        </button>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-slate-50 px-3 text-xs font-semibold text-slate-400 uppercase">
            or login with OTP
          </span>
          <div className="border-t border-slate-200 w-full" />
        </div>

        {/* Mobile + OTP Form */}
        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="patient-mobile" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Mobile Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="patient-mobile"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-white border border-medical-600 text-medical-700 hover:bg-medical-50 font-semibold text-sm transition"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-3 rounded-xl bg-medical-50 border border-medical-200 text-xs text-medical-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-medical-700 shrink-0" />
              <span>
                OTP sent to <strong>{phone}</strong> (Demo OTP: <strong>1234</strong>)
              </span>
            </div>

            <div>
              <label htmlFor="patient-otp" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Enter OTP
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="patient-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 1234"
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base tracking-widest focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                  setError('');
                }}
                className="px-4 min-h-[48px] rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-sm"
              >
                Change
              </button>
              <button
                type="submit"
                className="flex-1 min-h-[48px] rounded-xl bg-medical-700 hover:bg-medical-800 text-white font-semibold text-sm transition"
              >
                Verify &amp; View Reports
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
