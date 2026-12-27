import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileCheck2,
  Stethoscope,
  X,
} from 'lucide-react';
import PortalLayout from '../../components/layout/PortalLayout';
import { useLab } from '../../context/LabContext';

export default function DoctorDashboard() {
  const { bookings, approveReport, flagRetest, labInfo } = useLab();

  const [activeReview, setActiveReview] = useState(null);
  const [editedValues, setEditedValues] = useState([]);
  const [remarks, setRemarks] = useState('');
  const [previewReport, setPreviewReport] = useState(null);

  const pendingQueue = bookings.filter(
    (b) => b.status === 'Processing' || b.status === 'Sample Collected' || b.status === 'Re-test Flagged'
  );
  const approvedArchive = bookings.filter((b) => b.status === 'Report Ready');

  const openReview = (booking) => {
    setActiveReview(booking);
    setEditedValues(booking.reportValues ? booking.reportValues.map((v) => ({ ...v })) : []);
    setRemarks(
      booking.doctorRemarks || 'Correlate clinically. Routine parameters checked.'
    );
  };

  const handleValueChange = (index, newValue) => {
    setEditedValues((prev) =>
      prev.map((item, i) => (i === index ? { ...item, value: newValue } : item))
    );
  };

  const handleApprove = () => {
    if (!activeReview) return;
    approveReport(activeReview.id, {
      reportValues: editedValues,
      doctorRemarks: remarks,
    });
    setActiveReview(null);
  };

  const handleFlagRetest = () => {
    if (!activeReview) return;
    flagRetest(activeReview.id, remarks);
    setActiveReview(null);
  };

  return (
    <PortalLayout
      title="Pathologist / Doctor Dashboard"
      subtitle="Review processed lab values, add clinical remarks, and sign final reports."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Pending Review Queue */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-slate-900">
              Pending Review Queue ({pendingQueue.length})
            </h2>
          </div>

          {pendingQueue.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center text-sm text-slate-500">
              All processed samples have been reviewed!
            </div>
          ) : (
            <div className="space-y-3">
              {pendingQueue.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-mono font-bold text-slate-500">{b.id}</span>
                      <span className="font-display font-bold text-slate-900">
                        {b.patientName}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                          b.status === 'Re-test Flagged'
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : 'bg-purple-50 text-purple-800 border-purple-200'
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-700 mt-1">{b.testName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Logged: {b.createdAt}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openReview(b)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-xs sm:text-sm font-semibold shrink-0 transition"
                  >
                    <Stethoscope className="w-4 h-4" />
                    <span>Review Report</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Approved Reports Archive */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display font-bold text-lg text-slate-900">
            Approved Reports ({approvedArchive.length})
          </h2>

          <div className="space-y-3">
            {approvedArchive.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-display font-bold text-slate-900 text-sm truncate">
                      {b.patientName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 truncate mt-0.5">{b.testName}</p>
                  <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                    {b.doctorApproved ? 'Signed by Pathologist' : 'Marked Ready'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewReport(b)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Report</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Review Modal */}
      {activeReview && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-medical-700">
                  {activeReview.id}
                </span>
                <h2 className="font-display font-bold text-lg text-slate-900">
                  {activeReview.patientName} — {activeReview.testName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveReview(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Editable Result Values (Demo)
              </div>
              {editedValues.map((row, idx) => (
                <div
                  key={row.parameter}
                  className="grid grid-cols-12 items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <div className="col-span-5">
                    <div className="text-xs font-semibold text-slate-800">{row.parameter}</div>
                    <div className="text-[11px] text-slate-500">Ref: {row.reference}</div>
                  </div>
                  <div className="col-span-4">
                    <input
                      type="text"
                      value={row.value}
                      onChange={(e) => handleValueChange(idx, e.target.value)}
                      className="w-full min-h-[38px] px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-medical-600"
                    />
                  </div>
                  <div className="col-span-3 text-xs text-slate-500 text-right">{row.unit}</div>
                </div>
              ))}
            </div>

            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pathologist Remarks
              </label>
              <textarea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleFlagRetest}
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-sm transition"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Flag for Re-test</span>
              </button>

              <button
                type="button"
                onClick={handleApprove}
                className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 rounded-xl bg-medical-700 hover:bg-medical-800 text-white font-semibold text-sm shadow-sm transition"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Approve &amp; Sign Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Approved Report Preview Modal */}
      {previewReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative overflow-hidden bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-xl border border-slate-200">
            {/* Subtle DEMO Watermark */}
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
                  {labInfo.name} — Sample Report Preview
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

            <div className="text-sm space-y-1 mb-4">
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

            <div className="rounded-xl border border-slate-200 overflow-hidden mb-4">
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
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4">
                <span className="font-semibold">Pathologist Remarks:</span>{' '}
                {previewReport.doctorRemarks}
              </div>
            )}

            <div className="relative flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
              <span>Digitally Approved (Demo)</span>
              <span className="font-semibold text-slate-800">
                Consultant Pathologist (Demo Signature)
              </span>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
