import { Building2, Calendar, CalendarCheck, CircleCheck, Clock, Contact, LocateFixed, LogIn, LogOut, Radar, User, UserCheck } from 'lucide-react';
import { C } from '../../core/colors.js';
import AppCard from '../../shared/AppCard.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import GeofenceMap from '../attendance/GeofenceMap.jsx';
import StatCard from './StatCard.jsx';
import MiniHistoryCard from './MiniHistoryCard.jsx';
import TimeInfo from './TimeInfo.jsx';

export default function HomePage({ onPresensi, checkedIn, checkedOut }) {
  return (
    <div className="two-col">
      <div className="stack">
        <AppCard>
          <div className="row gap16">
            <div className="avatar" style={{ width: 60, height: 60, background: '#E7EFFC' }}>
              <User size={30} color={C.navy} />
            </div>
            <div className="grow">
              <div className="muted">☀️ Selamat Pagi,</div>
              <div className="name">Timothy Christopher</div>
              <div className="muted sm">Teknik Informatika • Universitas Esa Unggul</div>
            </div>
            <div className="icon-tile"><Contact size={22} color={C.navy} /></div>
          </div>
        </AppCard>

        <AppCard className="accent-top">
          <div className="row between wrap gap12">
            <div className="stack-sm">
              <div className="row gap8 strong"><Calendar size={16} color={C.muted} /> Senin, 10 Maret 2025</div>
              <div className="row gap8 sm"><span className="muted">Jam Kerja:</span><b>08:00 - 17:00 WIB</b></div>
            </div>
            <span className="sm strong" style={{ color: C.green }}>
              {checkedIn ? '● Presensi masuk tercatat' : '● Valid via Geofence GPS'}
            </span>
          </div>

          <div className="time-box">
            <TimeInfo label="Waktu Masuk" time={checkedIn ? '07:54' : '--:--'} icon={LogIn} color={C.green} />
            <div className="vline" />
            <TimeInfo label="Waktu Pulang" time={checkedOut ? '17:02' : '--:--'} icon={LogOut} color={C.navy} />
          </div>

          <button className="btn btn-filled btn-lg" onClick={onPresensi}>
            <UserCheck size={18} />
            {checkedOut ? 'Presensi Selesai' : checkedIn ? 'Presensi Pulang (Tersedia 17:00)' : 'Presensi Masuk'}
          </button>
        </AppCard>

        <div>
          <div className="row between section-title">
            <h3>Ringkasan Bulan Ini (Maret)</h3>
            <span className="muted sm">21 Hari Kerja</span>
          </div>
          <div className="grid3">
            <StatCard title="Hadir" value="18" unit="Hari" foot="94.7% Laju" color={C.cyan} icon={CircleCheck} />
            <StatCard title="Terlambat" value="1" unit="Hari" foot="+8 Menit" color={C.orange} icon={Clock} />
            <StatCard title="Izin/Cuti" value="0" unit="Hari" foot="Sisa Cuti: 12" color={C.blue} icon={CalendarCheck} />
          </div>
        </div>
      </div>

      <div className="stack">
        <AppCard>
          <div className="row gap8">
            <Building2 size={18} color={C.navy} />
            <h3 className="grow">Kantor Utama Esa Unggul</h3>
            <StatusPill text="Aktif" color={C.green} />
          </div>
          <p className="muted sm" style={{ margin: '10px 0 14px', lineHeight: 1.5 }}>
            Jl. Arjuna Utara No. 9, Kebon Jeruk, Jakarta Barat, DKI Jakarta 11510.
          </p>
          <GeofenceMap height={180} />
          <div className="hr" />
          <div className="row between sm">
            <span className="row gap8"><Radar size={16} color={C.muted} /> Radius Validasi: 50 Meter</span>
            <span className="row gap8 strong" style={{ color: C.green }}><LocateFixed size={16} /> Anda: 12m</span>
          </div>
        </AppCard>

        <AppCard>
          <div className="row between">
            <h3>Riwayat Presensi Terbaru</h3>
            <button className="link-btn" onClick={onPresensi}>Lihat Semua ›</button>
          </div>
          <MiniHistoryCard date="Jumat, 07 Mar 2025" time="07:50" status="Hadir" color={C.cyan} out="17:05" />
          <MiniHistoryCard date="Kamis, 06 Mar 2025" time="08:12" status="Terlambat" color={C.orange} out="17:02" />
        </AppCard>
      </div>
    </div>
  );
}
