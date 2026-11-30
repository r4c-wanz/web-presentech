import { useState } from 'react';
import { History, Home, MapPin, User } from 'lucide-react';
import { useToast } from '../../core/Toast.jsx';
import HomePage from '../home/HomePage.jsx';
import AttendancePage from '../attendance/AttendancePage.jsx';
import HistoryPage from '../history/HistoryPage.jsx';
import ProfilePage from '../profile/ProfilePage.jsx';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';

const PAGES = [
  { label: 'Beranda', icon: Home, title: 'Beranda', subtitle: 'Ringkasan presensi dan aktivitas Anda' },
  { label: 'Presensi', icon: MapPin, title: 'Presensi Geofencing', subtitle: 'PresenTech v2.4 • Modul Presensi C.3' },
  { label: 'Riwayat', icon: History, title: 'Riwayat Presensi', subtitle: 'Bab C.4 • Rekap Log Digital Karyawan' },
  { label: 'Profil', icon: User, title: 'Profil', subtitle: 'Informasi akun karyawan' },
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
    <AttendancePage checkedIn={checkedIn} checkedOut={checkedOut} onCheckIn={checkIn} onCheckOut={checkOut} />,
    <HistoryPage filter={historyFilter} onFilter={setHistoryFilter} />,
    <ProfilePage onLogout={onLogout} />,
  ];

  return (
    <div className="shell">
      <Sidebar items={PAGES} tab={tab} onSelect={setTab} />
      <div className="main">
        <Header title={PAGES[tab].title} subtitle={PAGES[tab].subtitle} onProfile={() => setTab(3)} />
        {/* Semua halaman tetap ter-mount supaya state-nya awet (padanan IndexedStack). */}
        <main className="shell-body">
          {views.map((view, i) => (
            <section key={i} className="tab" hidden={tab !== i}>
              <div className="tab-inner">{view}</div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
