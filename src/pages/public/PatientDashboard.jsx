import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  CheckCircle2,
  Eye,
  FileText,
  LogOut,
  MessageCircle,
  Printer,
  X,
} from 'lucide-react';
import { useLab } from '../../context/LabContext';

const STATUS_STEPS = ['Booked', 'Sample Collected', 'Processing', 'Report Ready'];

const STATUS_BADGE = {
  Booked: 'bg-sky-50 text-sky-800 border-sky-200',
  'Sample Collected': 'bg-amber-50 text-amber-800 border-amber-200',
  Processing: 'bg-purple-50 text-purple-800 border-purple-200',
  'Report Ready': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Re-test Flagged': 'bg-rose-50 text-rose-800 border-rose-200',
};

export default function PatientDashboard() {
  const { bookings, patientUser, logoutPatient, labInfo, buildLabWhatsAppUrl } = useLab();
  const navigate = useNavigate();
  const [previewReport, setPreviewReport] = useState(null);

  const myBookings = useMemo(() => {
    if (!patientUser) return [];
    if (patientUser.isDemo) {
      return bookings;
    }
    const cleanPhone = patientUser.phone.replace(/\D/g, '').slice(-10);
    return bookings.filter((b) => {
      const bookingPhone = (b.phone || '').replace(/\D/g, '').slice(-10);
      return bookingPhone === cleanPhone || b.createdAt === 'Just now';
    });
  }, [bookings, patientUser]);

  const handleLogout = () => {
    logoutPatient();
    navigate('/login');
  };

  const whatsappHelpUrl = buildLabWhatsAppUrl(
    `Hello ${labInfo.name}, I need help regarding my booked test or lab report.`
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Header */}
      <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-medical-50 text-medical-800 border border-medical-200 mb-1.5">
            Patient Portal (Demo)
          </span>
          <h1 className="font-display font-extrabold text-2xl text-slate-900">
            My Bookings &amp; Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Signed in as <strong>{patientUser?.name || 'Patient'}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/book"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-xs sm:text-sm font-semibold transition"
          >
            <CalendarPlus className="w-4 h-4" />
            <span>Book New Test</span>
          </Link>

          <a
            href={whatsappHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white text-xs sm:text-sm font-semibold transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Lab</span>
          </a>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Bookings List */}
      {myBookings.length === 0 ? (
        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
          <FileText className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="font-semibold text-slate-800">No bookings found for this number</p>
          <p className="text-sm text-slate-500">
            Book a test online or use Demo Patient Login to preview sample reports.
          </p>
          <Link
            to="/book"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-medical-700 text-white font-semibold text-sm"
          >
            Book a Test
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myBookings.map((b) => {
            const currentStepIdx = STATUS_STEPS.indexOf(b.status);
            return (
              <div
                key={b.id}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-slate-500">{b.id}</span>
                      <h2 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                        {b.testName}
                      </h2>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                          STATUS_BADGE[b.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Patient: {b.patientName} • Slot: {b.timeSlot} • Home Collection:{' '}
                      {b.homeCollection}
                    </p>
                  </div>

                  {b.status === 'Report Ready' && (
                    <button
                      type="button"
                      onClick={() => setPreviewReport(b)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-xs sm:text-sm font-semibold shrink-0 transition"
                    >
                      <Eye className="w-4 h-4" />
                      <span>View / Download Report</span>
                    </button>
                  )}
                </div>

                {/* Live Status Stepper */}
                <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-slate-100">
                  {STATUS_STEPS.map((step, idx) => {
                    const completed = currentStepIdx >= idx;
                    return (
                      <div key={step} className="text-center">
                        <div
                          className={`h-1.5 rounded-full mb-1.5 ${
                            completed ? 'bg-medical-600' : 'bg-slate-200'
                          }`}
                        />
                        <span
                          className={`text-[10px] sm:text-xs font-semibold block leading-tight ${
                            completed ? 'text-medical-800' : 'text-slate-400'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable Report Preview Modal */}
      {previewReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative overflow-hidden bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-xl border border-slate-200">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
            >
              <span className="font-display font-extrabold text-6xl tracking-widest -rotate-12 text-slate-900">
                DEMO REPORT
              </span>
            </div>

            <div className="relative flex items-start justify-between border-b border-slate-200 pb-3 mb-4">
              <div>
                <div className="font-display font-extrabold text-medical-800 text-base">
                  {labInfo.name} — Sample Lab Report
                </div>
                <p className="text-xs text-slate-500">{labInfo.location}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewReport(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative text-sm space-y-1 mb-4">
              <div>
                <span className="text-slate-500">Patient:</span>{' '}
                <span className="font-bold text-slate-900">{previewReport.patientName}</span> (
                {previewReport.id})
              </div>
              <div>
                <span className="text-slate-500">Test:</span>{' '}
                <span className="font-semibold text-slate-800">{previewReport.testName}</span>
              </div>
            </div>

            <div className="relative rounded-xl border border-slate-200 overflow-hidden mb-4">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="text-left px-3 py-2 font-semibold">Parameter</th>
                    <th className="text-left px-3 py-2 font-semibold">Result</th>
                    <th className="text-left px-3 py-2 font-semibold">Ref Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(previewReport.reportValues || []).map((row) => (
                    <tr key={row.parameter}>
                      <td className="px-3 py-2 font-medium text-slate-800">{row.parameter}</td>
                      <td className="px-3 py-2 font-bold text-medical-700">
                        {row.value} {row.unit}
                      </td>
                      <td className="px-3 py-2 text-slate-500">{row.reference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {previewReport.doctorRemarks && (
              <div className="relative p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4">
                <span className="font-semibold">Remarks:</span> {previewReport.doctorRemarks}
              </div>
            )}

            <div className="relative flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                Verified (Demo)
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-xs font-semibold transition"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
