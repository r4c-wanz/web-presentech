import { useState } from 'react';
import { History, Home, MapPin, User } from 'lucide-react';
import { useToast } from '../../core/Toast.jsx';
import HomePage from '../home/HomePage.jsx';
import AttendancePage from '../attendance/AttendancePage.jsx';
import HistoryPage from '../history/HistoryPage.jsx';
import ProfilePage from '../profile/ProfilePage.jsx';

const DESTINATIONS = [
  { label: 'Beranda', icon: Home },
  { label: 'Presensi', icon: MapPin },
  { label: 'Riwayat', icon: History },
  { label: 'Profil', icon: User },
];

export default function MainShell({ onLogout }) {
  const toast = useToast();
  const [tab, setTab] = useState(0);
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [historyFilter, setHistoryFilter] = useState('Semua');

  const checkIn = () => { setCheckedIn(true); toast('Check-in berhasil dicatat.'); };
  const checkOut = () => { setCheckedOut(true); toast('Check-out berhasil dicatat.'); };

  const views = [
    <HomePage onPresensi={() => setTab(1)} checkedIn={checkedIn} checkedOut={checkedOut} />,
    <AttendancePage checkedIn={checkedIn} checkedOut={checkedOut} onCheckIn={checkIn} onCheckOut={checkOut} onBack={() => setTab(0)} />,
    <HistoryPage filter={historyFilter} onFilter={setHistoryFilter} />,
    <ProfilePage onLogout={onLogout} />,
  ];

  return (
    <>
      {/* Semua tab tetap ter-mount (seperti IndexedStack) supaya state-nya awet. */}
      <main className="shell-body">
        {views.map((view, i) => (
          <section key={i} className="tab" hidden={tab !== i}>{view}</section>
        ))}
      </main>
      <nav className="nav" aria-label="Navigasi utama">
        {DESTINATIONS.map(({ label, icon: Icon }, i) => (
          <button key={label} className={`nav-item ${tab === i ? 'selected' : ''}`} onClick={() => setTab(i)} aria-current={tab === i ? 'page' : undefined}>
            <span className="nav-pill"><Icon size={22} strokeWidth={tab === i ? 2.4 : 1.8} /></span>
            <span className="nav-label">{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
