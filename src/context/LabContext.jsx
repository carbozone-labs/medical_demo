import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_FAQS,
  DEMO_LAB_INFO,
  DEMO_TESTS_AND_PACKAGES,
} from '../data/demoData';

const STORAGE_KEYS = {
  AUTH_ROLE: 'demo_lab_auth_role_v2',
  PATIENT_USER: 'demo_lab_patient_user_v2',
  BOOKINGS: 'demo_lab_bookings_v2',
  TESTS: 'demo_lab_tests_v2',
  LAB_INFO: 'demo_lab_info_v2',
  FAQS: 'demo_lab_faqs_v2',
};

const INITIAL_BOOKINGS = [
  {
    id: 'DMO-101',
    patientName: 'Patient A (Demo)',
    phone: '9999900101',
    testName: 'CBC (Complete Blood Count)',
    timeSlot: 'Morning 7–9 AM',
    homeCollection: 'Yes',
    addressNote: 'Sector 4, Main Road (Demo Area)',
    status: 'Processing',
    createdAt: 'Today, 7:45 AM',
    doctorApproved: false,
    doctorRemarks: '',
    reportValues: [
      { parameter: 'Hemoglobin', value: '13.2', unit: 'g/dL', reference: '12.0 – 15.5' },
      { parameter: 'Total WBC Count', value: '7,200', unit: '/cumm', reference: '4,000 – 11,000' },
      { parameter: 'Platelet Count', value: '2.50', unit: 'Lakh/cumm', reference: '1.50 – 4.50' },
    ],
  },
  {
    id: 'DMO-102',
    patientName: 'Patient B (Demo)',
    phone: '9999900102',
    testName: 'Blood Sugar (Fasting / PP)',
    timeSlot: 'Morning 7–9 AM',
    homeCollection: 'No',
    addressNote: '',
    status: 'Processing',
    createdAt: 'Today, 8:20 AM',
    doctorApproved: false,
    doctorRemarks: '',
    reportValues: [
      { parameter: 'Fasting Blood Sugar', value: '108', unit: 'mg/dL', reference: '70 – 100' },
      { parameter: 'Post-Meal (PP) Sugar', value: '142', unit: 'mg/dL', reference: '< 140' },
    ],
  },
  {
    id: 'DMO-103',
    patientName: 'Patient C (Demo)',
    phone: '9999900103',
    testName: 'Thyroid Profile (T3, T4, TSH)',
    timeSlot: '9–11 AM',
    homeCollection: 'Yes',
    addressNote: 'Near City Circle (Demo Area)',
    status: 'Booked',
    createdAt: 'Today, 9:05 AM',
    doctorApproved: false,
    doctorRemarks: '',
    reportValues: [
      { parameter: 'T3 (Triiodothyronine)', value: '1.15', unit: 'ng/mL', reference: '0.80 – 2.00' },
      { parameter: 'T4 (Thyroxine)', value: '8.2', unit: 'µg/dL', reference: '5.1 – 14.1' },
      { parameter: 'TSH', value: '3.10', unit: 'µIU/mL', reference: '0.27 – 4.20' },
    ],
  },
  {
    id: 'DMO-104',
    patientName: 'Patient D (Demo)',
    phone: '9999900104',
    testName: 'Lipid Profile',
    timeSlot: '9–11 AM',
    homeCollection: 'No',
    addressNote: '',
    status: 'Sample Collected',
    createdAt: 'Today, 9:30 AM',
    doctorApproved: false,
    doctorRemarks: '',
    reportValues: [
      { parameter: 'Total Cholesterol', value: '184', unit: 'mg/dL', reference: '< 200' },
      { parameter: 'HDL Cholesterol', value: '47', unit: 'mg/dL', reference: '> 40' },
      { parameter: 'Triglycerides', value: '135', unit: 'mg/dL', reference: '< 150' },
    ],
  },
  {
    id: 'DMO-105',
    patientName: 'Patient E (Demo)',
    phone: '9999900105',
    testName: 'Basic Full Body Checkup',
    timeSlot: 'Morning 7–9 AM',
    homeCollection: 'Yes',
    addressNote: 'Green Park Lane (Demo Area)',
    status: 'Report Ready',
    createdAt: 'Yesterday, 8:10 AM',
    doctorApproved: true,
    doctorRemarks: 'Sample demo report: all routine parameters within reference range.',
    reportValues: [
      { parameter: 'Hemoglobin', value: '13.4', unit: 'g/dL', reference: '12.0 – 15.5' },
      { parameter: 'Fasting Blood Sugar', value: '92', unit: 'mg/dL', reference: '70 – 100' },
      { parameter: 'Total Cholesterol', value: '174', unit: 'mg/dL', reference: '< 200' },
    ],
  },
];

export const DEMO_STAFF = [
  {
    id: 'STF-01',
    name: 'Front Desk Staff (Demo)',
    role: 'Receptionist',
    roleKey: 'reception',
    email: 'reception@demolab.example',
    shift: 'Morning Shift',
    status: 'Active',
  },
  {
    id: 'STF-02',
    name: 'Consultant Pathologist (Demo)',
    role: 'Pathologist / Doctor',
    roleKey: 'doctor',
    email: 'doctor@demolab.example',
    shift: 'Report Review',
    status: 'Active',
  },
  {
    id: 'STF-03',
    name: 'Center Manager (Demo)',
    role: 'Lab Admin',
    roleKey: 'admin',
    email: 'admin@demolab.example',
    shift: 'Management',
    status: 'Active',
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

const LabContext = createContext(null);

export function LabProvider({ children }) {
  const [authRole, setAuthRole] = useState(() => readStorage(STORAGE_KEYS.AUTH_ROLE, null));
  const [patientUser, setPatientUser] = useState(() =>
    readStorage(STORAGE_KEYS.PATIENT_USER, null)
  );
  const [bookings, setBookings] = useState(() =>
    readStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS)
  );
  const [tests, setTests] = useState(() =>
    readStorage(STORAGE_KEYS.TESTS, DEMO_TESTS_AND_PACKAGES)
  );
  const [labInfo, setLabInfo] = useState(() =>
    readStorage(STORAGE_KEYS.LAB_INFO, DEMO_LAB_INFO)
  );
  const [faqs, setFaqs] = useState(() => readStorage(STORAGE_KEYS.FAQS, DEMO_FAQS));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH_ROLE, JSON.stringify(authRole));
    } catch {
      // ignore storage errors
    }
  }, [authRole]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PATIENT_USER, JSON.stringify(patientUser));
    } catch {
      // ignore storage errors
    }
  }, [patientUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(tests));
    } catch {
      // ignore
    }
  }, [tests]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LAB_INFO, JSON.stringify(labInfo));
    } catch {
      // ignore
    }
  }, [labInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAQS, JSON.stringify(faqs));
    } catch {
      // ignore
    }
  }, [faqs]);

  const loginAs = (role) => setAuthRole(role);
  const logout = () => setAuthRole(null);

  const loginPatient = ({ phone = '9999900105', isDemo = false } = {}) => {
    const clean = phone.replace(/\D/g, '').slice(-10) || '9999900105';
    setPatientUser({
      phone: clean,
      name: isDemo ? 'Demo Patient' : `Patient (${clean})`,
      isDemo,
    });
  };
  const logoutPatient = () => setPatientUser(null);

  const addBooking = ({
    patientName,
    phone = '',
    testName,
    timeSlot,
    homeCollection = 'No',
    addressNote = '',
  }) => {
    const nextNumber = 101 + bookings.length;
    const newBooking = {
      id: `DMO-${nextNumber}`,
      patientName: patientName.trim(),
      phone: phone.trim() || 'Not provided',
      testName,
      timeSlot,
      homeCollection,
      addressNote: addressNote.trim(),
      status: 'Booked',
      createdAt: 'Just now',
      doctorApproved: false,
      doctorRemarks: '',
      reportValues: [
        { parameter: 'Primary Marker', value: 'Normal', unit: '', reference: 'Within range' },
      ],
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const updateBookingStatus = (id, status) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status,
              doctorApproved: status === 'Report Ready' ? b.doctorApproved : false,
            }
          : b
      )
    );
  };

  const approveReport = (id, { reportValues, doctorRemarks }) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: 'Report Ready',
              doctorApproved: true,
              reportValues,
              doctorRemarks,
            }
          : b
      )
    );
  };

  const flagRetest = (id, doctorRemarks) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: 'Re-test Flagged',
              doctorApproved: false,
              doctorRemarks: doctorRemarks || 'Sample flagged for re-testing (Demo).',
            }
          : b
      )
    );
  };

  const addTest = (test) => {
    const newTest = {
      ...test,
      id: `test-${Date.now()}`,
      featured: Boolean(test.featured),
      popular: Boolean(test.popular),
    };
    setTests((prev) => [newTest, ...prev]);
  };

  const updateTest = (id, updatedFields) => {
    setTests((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t)));
  };

  const deleteTest = (id) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
  };

  const updateLabInfo = (updates) => {
    setLabInfo((prev) => ({ ...prev, ...updates }));
  };

  const updateFaq = (id, updates) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const buildLabWhatsAppUrl = (message) => {
    const num = (labInfo.whatsappNumber || '919999999999').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  };

  return (
    <LabContext.Provider
      value={{
        authRole,
        loginAs,
        logout,
        patientUser,
        loginPatient,
        logoutPatient,
        bookings,
        addBooking,
        updateBookingStatus,
        approveReport,
        flagRetest,
        tests,
        addTest,
        updateTest,
        deleteTest,
        labInfo,
        updateLabInfo,
        faqs,
        updateFaq,
        buildLabWhatsAppUrl,
        demoStaff: DEMO_STAFF,
      }}
    >
      {children}
    </LabContext.Provider>
  );
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) {
    throw new Error('useLab must be used within a LabProvider');
  }
  return ctx;
}
