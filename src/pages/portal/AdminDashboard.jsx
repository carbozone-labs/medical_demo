import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Edit2,
  FlaskConical,
  Home,
  IndianRupee,
  Plus,
  Settings,
  Trash2,
  Users,
} from 'lucide-react';
import PortalLayout from '../../components/layout/PortalLayout';
import { useLab } from '../../context/LabContext';
import { TEST_CATEGORIES } from '../../data/demoData';

const TABS = [
  { id: 'tests', label: 'Manage Tests & Packages', icon: FlaskConical },
  { id: 'settings', label: 'Lab Settings & FAQs', icon: Settings },
  { id: 'staff', label: 'Staff Overview', icon: Users },
];

export default function AdminDashboard() {
  const {
    bookings,
    tests,
    addTest,
    updateTest,
    deleteTest,
    labInfo,
    updateLabInfo,
    faqs,
    updateFaq,
    demoStaff,
  } = useLab();

  const [activeTab, setActiveTab] = useState('tests');
  const [savedNotice, setSavedNotice] = useState('');

  // New / Edit Test state
  const [editingTestId, setEditingTestId] = useState(null);
  const [testForm, setTestForm] = useState({
    name: '',
    category: 'Blood Tests',
    price: '₹400',
    fasting: 'No fasting',
    description: '',
  });

  // Lab Settings local form
  const [settingsForm, setSettingsForm] = useState({
    name: labInfo.name,
    location: labInfo.location,
    phoneDisplay: labInfo.phoneDisplay,
    whatsappNumber: labInfo.whatsappNumber,
    address: labInfo.address,
    monSatHours: labInfo.timings[0]?.hours || '7:00 AM – 8:00 PM',
    sunHours: labInfo.timings[1]?.hours || '7:00 AM – 1:00 PM',
  });

  const kpis = useMemo(() => {
    const totalPatients = bookings.length;
    const homeCollections = bookings.filter((b) => b.homeCollection === 'Yes').length;
    const pendingReports = bookings.filter((b) => b.status !== 'Report Ready').length;
    const approxRevenue = bookings.reduce((sum, b) => {
      const matched = tests.find((t) => t.name === b.testName);
      const numeric = matched ? parseInt(matched.price.replace(/[^\d]/g, ''), 10) || 400 : 400;
      return sum + numeric;
    }, 0);
    return { totalPatients, homeCollections, pendingReports, approxRevenue };
  }, [bookings, tests]);

  const showSaved = (msg) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleTestSubmit = (e) => {
    e.preventDefault();
    if (!testForm.name.trim()) return;

    if (editingTestId) {
      updateTest(editingTestId, testForm);
      setEditingTestId(null);
      showSaved('Test updated on public website!');
    } else {
      addTest({
        ...testForm,
        description: testForm.description || 'Diagnostic test at Demo Pathology Lab.',
      });
      showSaved('New test added to public catalog!');
    }

    setTestForm({
      name: '',
      category: 'Blood Tests',
      price: '₹400',
      fasting: 'No fasting',
      description: '',
    });
  };

  const startEditTest = (test) => {
    setEditingTestId(test.id);
    setTestForm({
      name: test.name,
      category: test.category,
      price: test.price,
      fasting: test.fasting,
      description: test.description || '',
    });
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    const digits = settingsForm.whatsappNumber.replace(/\D/g, '') || '919999999999';
    updateLabInfo({
      name: settingsForm.name.trim() || 'Demo Pathology Lab',
      location: settingsForm.location.trim() || 'Your Area, City (Demo Location)',
      phoneDisplay: settingsForm.phoneDisplay,
      phoneHref: `tel:+${digits}`,
      whatsappNumber: digits,
      address: settingsForm.address,
      timings: [
        { day: 'Mon – Sat', hours: settingsForm.monSatHours },
        { day: 'Sunday', hours: settingsForm.sunHours },
      ],
    });
    showSaved('Lab settings synced live with public website!');
  };

  return (
    <PortalLayout
      title="Admin Dashboard"
      subtitle="Overview of lab metrics, live test catalog management, and website settings."
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Patients</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {kpis.totalPatients}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Revenue (Approx. Demo)</span>
            <IndianRupee className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            ₹{kpis.approxRevenue.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Home Collections</span>
            <Home className="w-4 h-4 text-medical-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {kpis.homeCollections}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Pending Reports</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 font-display font-extrabold text-2xl text-slate-900">
            {kpis.pendingReports}
          </div>
        </div>
      </div>

      {savedNotice && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                active
                  ? 'bg-medical-700 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Manage Tests & Packages */}
      {activeTab === 'tests' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add/Edit Form */}
          <div className="lg:col-span-5">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h2 className="font-display font-bold text-base text-slate-900 mb-3">
                {editingTestId ? 'Edit Test / Package' : 'Add New Test / Package'}
              </h2>
              <form onSubmit={handleTestSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Test Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={testForm.name}
                    onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                    placeholder="e.g., Vitamin B12 Test"
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-medical-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={testForm.category}
                      onChange={(e) => setTestForm({ ...testForm, category: e.target.value })}
                      className="w-full min-h-[42px] px-2.5 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
                    >
                      {TEST_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Approx Price
                    </label>
                    <input
                      type="text"
                      value={testForm.price}
                      onChange={(e) => setTestForm({ ...testForm, price: e.target.value })}
                      placeholder="₹500"
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fasting Tag
                  </label>
                  <select
                    value={testForm.fasting}
                    onChange={(e) => setTestForm({ ...testForm, fasting: e.target.value })}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="No fasting">No fasting</option>
                    <option value="Fasting needed">Fasting needed</option>
                    <option value="Fasting preferred">Fasting preferred</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={testForm.description}
                    onChange={(e) => setTestForm({ ...testForm, description: e.target.value })}
                    placeholder="Brief description shown on Tests page..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="flex gap-2 pt-1">
                  {editingTestId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTestId(null);
                        setTestForm({
                          name: '',
                          category: 'Blood Tests',
                          price: '₹400',
                          fasting: 'No fasting',
                          description: '',
                        });
                      }}
                      className="px-4 min-h-[42px] rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl bg-medical-700 hover:bg-medical-800 text-white text-sm font-semibold transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{editingTestId ? 'Save Changes' : 'Add to Catalog'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Existing Catalog List */}
          <div className="lg:col-span-7 space-y-2.5">
            {tests.map((test) => (
              <div
                key={test.id}
                className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-display font-bold text-slate-900 text-sm truncate">
                    {test.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {test.category} • {test.fasting} •{' '}
                    <span className="font-bold text-medical-700">{test.price}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditTest(test)}
                    aria-label={`Edit ${test.name}`}
                    className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteTest(test.id);
                      showSaved('Test removed from catalog.');
                    }}
                    aria-label={`Delete ${test.name}`}
                    className="p-2 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Lab Settings & FAQs */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form
            onSubmit={handleSaveSettings}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3.5"
          >
            <h2 className="font-display font-bold text-base text-slate-900">
              Lab Branding, Contact &amp; Timings
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lab Name
                </label>
                <input
                  type="text"
                  value={settingsForm.name}
                  onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Area / City Badge
                </label>
                <input
                  type="text"
                  value={settingsForm.location}
                  onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Display Phone
              </label>
              <input
                type="text"
                value={settingsForm.phoneDisplay}
                onChange={(e) => setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                WhatsApp Number (with 91)
              </label>
              <input
                type="text"
                value={settingsForm.whatsappNumber}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                }
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Lab Address
              </label>
              <textarea
                rows={2}
                value={settingsForm.address}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mon – Sat Hours
                </label>
                <input
                  type="text"
                  value={settingsForm.monSatHours}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, monSatHours: e.target.value })
                  }
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sunday Hours
                </label>
                <input
                  type="text"
                  value={settingsForm.sunHours}
                  onChange={(e) => setSettingsForm({ ...settingsForm, sunHours: e.target.value })}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-medical-700 hover:bg-medical-800 text-white font-semibold text-sm transition"
            >
              Save Lab Settings
            </button>
          </form>

          {/* Editable FAQs */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-display font-bold text-base text-slate-900">
              Edit Public FAQ Answers
            </h2>
            {faqs.map((faq) => (
              <div key={faq.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-slate-800">{faq.question}</div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    updateFaq(faq.id, { answer: e.target.value });
                    showSaved('FAQ answer updated live!');
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-700"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Staff Overview */}
      {activeTab === 'staff' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {demoStaff.map((member) => (
            <div
              key={member.id}
              className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-400">{member.id}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {member.status}
                </span>
              </div>
              <div className="font-display font-bold text-slate-900 text-base">{member.name}</div>
              <div className="text-xs font-semibold text-medical-700">{member.role}</div>
              <div className="text-xs text-slate-500">{member.email}</div>
              <div className="text-xs text-slate-500">Shift: {member.shift}</div>
            </div>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
