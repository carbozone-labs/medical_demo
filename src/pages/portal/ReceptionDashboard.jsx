import { useMemo, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  FlaskConical,
  Home,
  MessageCircle,
  Plus,
  Search,
  X,
} from 'lucide-react';
import PortalLayout from '../../components/layout/PortalLayout';
import { useLab } from '../../context/LabContext';
import { TIME_SLOTS } from '../../data/demoData';

const STATUS_OPTIONS = ['Booked', 'Sample Collected', 'Processing', 'Report Ready'];

const STATUS_BADGE = {
  Booked: 'bg-sky-50 text-sky-800 border-sky-200',
  'Sample Collected': 'bg-amber-50 text-amber-800 border-amber-200',
  Processing: 'bg-purple-50 text-purple-800 border-purple-200',
  'Report Ready': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Re-test Flagged': 'bg-rose-50 text-rose-800 border-rose-200',
};

function buildStatusMessage(booking, labName) {
  switch (booking.status) {
    case 'Sample Collected':
      return `Hello ${booking.patientName}, your sample for ${booking.testName} has been collected at ${labName}. Your report will be shared soon.`;
    case 'Processing':
      return `Hello ${booking.patientName}, your sample for ${booking.testName} is currently under lab processing at ${labName}.`;
    case 'Report Ready':
      return `Hello ${booking.patientName}, your lab report for ${booking.testName} is ready at ${labName}. Please reply to receive your PDF or collect the hard copy.`;
    default:
      return `Hello ${booking.patientName}, your booking (${booking.id}) for ${booking.testName} at ${labName} (${booking.timeSlot}) is confirmed.`;
  }
}

export default function ReceptionDashboard() {
  const { bookings, tests, addBooking, updateBookingStatus, labInfo } = useLab();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);

  // Walk-in form state
  const [walkinName, setWalkinName] = useState('');
  const [walkinPhone, setWalkinPhone] = useState('');
  const [walkinTest, setWalkinTest] = useState(tests[0]?.name || 'CBC (Complete Blood Count)');
  const [walkinTime, setWalkinTime] = useState(TIME_SLOTS[0]);
  const [walkinHome, setWalkinHome] = useState('No');

  const stats = useMemo(() => {
    const total = bookings.length;
    const pendingHome = bookings.filter(
      (b) => b.homeCollection === 'Yes' && b.status === 'Booked'
    ).length;
    const collected = bookings.filter(
      (b) => b.status === 'Sample Collected' || b.status === 'Processing'
    ).length;
    const ready = bookings.filter((b) => b.status === 'Report Ready').length;
    return { total, pendingHome, collected, ready };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.patientName.toLowerCase().includes(q) ||
        b.testName.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, searchQuery, statusFilter]);

  const handleAddWalkin = (e) => {
    e.preventDefault();
    if (!walkinName.trim()) return;
    addBooking({
      patientName: walkinName,
      phone: walkinPhone,
      testName: walkinTest,
      timeSlot: walkinTime,
      homeCollection: walkinHome,
      addressNote: walkinHome === 'Yes' ? 'Added by Reception (Demo Area)' : '',
    });
    setWalkinName('');
    setWalkinPhone('');
    setWalkinHome('No');
    setModalOpen(false);
  };

  const openWhatsAppUpdate = (booking) => {
    const msg = buildStatusMessage(booking, labInfo.name);
    const cleanPhone = booking.phone.replace(/\D/g, '');
    const target = cleanPhone.length >= 10 ? `91${cleanPhone.slice(-10)}` : labInfo.whatsappNumber;
    window.open(`https://wa.me/${target}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <PortalLayout
      title="Reception Dashboard"
      subtitle="Manage walk-in & WhatsApp bookings, sample collection, and patient updates."
    >
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Today&apos;s Bookings</span>
            <CalendarCheck className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {stats.total}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Pending Home Pickup</span>
            <Home className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {stats.pendingHome}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>In Collection / Lab</span>
            <FlaskConical className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {stats.collected}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Reports Ready</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {stats.ready}
          </div>
        </div>
      </div>

      {/* Action Bar: Search, Filter, Add Walk-in */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient name, ID, phone, or test..."
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-medical-600"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
          <option value="Re-test Flagged">Re-test Flagged</option>
        </select>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-sm font-semibold shadow-sm transition shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Walk-in Patient</span>
        </button>
      </div>

      {/* Live Bookings Queue */}
      <div className="space-y-3">
        {filteredBookings.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white border border-slate-200 text-sm text-slate-500">
            No bookings match your current filter.
          </div>
        ) : (
          filteredBookings.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-500">{b.id}</span>
                  <h3 className="font-display font-bold text-slate-900 text-base">
                    {b.patientName}
                  </h3>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      STATUS_BADGE[b.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {b.status}
                  </span>
                  {b.homeCollection === 'Yes' && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-medical-50 text-medical-800 border border-medical-200">
                      <Home className="w-3 h-3" />
                      Home Pickup
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-700">{b.testName}</p>
                <p className="text-xs text-slate-500">
                  Phone: {b.phone} • Slot: {b.timeSlot}
                  {b.addressNote ? ` • Area: ${b.addressNote}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                <select
                  value={STATUS_OPTIONS.includes(b.status) ? b.status : 'Processing'}
                  onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                  aria-label={`Update status for ${b.patientName}`}
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-medical-600"
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => openWhatsAppUpdate(b)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-whatsapp-600 hover:bg-whatsapp-700 text-white text-xs sm:text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Send WhatsApp Update</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Walk-in Patient Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-slate-900">
                Add Walk-in Patient
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddWalkin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Patient Name *
                </label>
                <input
                  type="text"
                  required
                  value={walkinName}
                  onChange={(e) => setWalkinName(e.target.value)}
                  placeholder="e.g., Patient Name (Demo)"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={walkinPhone}
                  onChange={(e) => setWalkinPhone(e.target.value)}
                  placeholder="e.g., 98XXXXXXXX"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Test / Package
                </label>
                <select
                  value={walkinTest}
                  onChange={(e) => setWalkinTest(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-medical-600"
                >
                  {tests.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                  <option value="Other / Multiple Tests">Other / Multiple Tests</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Time Slot</label>
                <select
                  value={walkinTime}
                  onChange={(e) => setWalkinTime(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-medical-600"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Home Collection?
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {['No', 'Yes'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWalkinHome(opt)}
                      className={`min-h-[40px] rounded-xl text-xs font-semibold border transition ${
                        walkinHome === opt
                          ? 'bg-medical-50 border-medical-600 text-medical-800'
                          : 'bg-white border-slate-300 text-slate-600'
                      }`}
                    >
                      {opt === 'Yes' ? 'Yes, Home Pickup' : 'No, Walk-in'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] rounded-xl bg-medical-700 hover:bg-medical-800 text-white font-semibold text-sm"
                >
                  Add Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
