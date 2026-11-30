import { Building2, Calendar, CalendarCheck, CircleCheck, Clock, Contact, LocateFixed, LogIn, LogOut, Radar, User, UserCheck } from 'lucide-react';
import { C, t } from '../../core/colors.js';
import AppCard from '../../shared/AppCard.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import TopBar from '../../shared/TopBar.jsx';
import { Divider, Gap } from '../../shared/layout.jsx';
import StatCard from './StatCard.jsx';
import MiniHistoryCard from './MiniHistoryCard.jsx';
import TimeInfo from './TimeInfo.jsx';

export default function HomePage({ onPresensi, checkedIn, checkedOut }) {
  return (
    <div className="page" style={{ padding: '12px 18px 20px' }}>
      <TopBar />
      <Gap h={15} />

      <AppCard>
        <div className="row">
          <div className="avatar" style={{ width: 44, height: 44, background: '#E7EFFC' }}>
            <User size={25} color={C.navy} />
          </div>
          <div className="grow" style={{ marginLeft: 11 }}>
            <div style={t(11, C.muted)}>☀️ Selamat Pagi,</div>
            <div style={{ marginTop: 3, ...t(15, C.ink, 800) }}>Timothy Christopher</div>
            <div style={t(10, C.muted)}>Teknik Informatika • Universitas Esa Unggul</div>
          </div>
          <div style={{ padding: 9, background: '#EEF2FF', borderRadius: 10, display: 'flex' }}>
            <Contact size={19} color={C.navy} />
          </div>
        </div>
      </AppCard>
      <Gap h={18} />

      <AppCard>
        <div style={{ height: 4, background: C.navy, borderRadius: '12px 12px 0 0' }} />
        <Gap h={12} />
        <div className="row" style={{ gap: 7 }}>
          <Calendar size={13} color={C.muted} />
          <span style={t(11, C.ink, 700)}>Senin, 10 Maret 2025</span>
        </div>
        <Gap h={9} />
        <div className="row" style={{ gap: 8 }}>
          <span style={t(10, C.muted)}>Jam Kerja:</span>
          <span style={t(11, C.ink, 700)}>08:00 - 17:00 WIB</span>
        </div>
        <Gap h={12} />
        <div className="row" style={{ padding: 12, background: '#F3FAFC', borderRadius: 10 }}>
          <div className="grow"><TimeInfo label="Waktu Masuk" time={checkedIn ? '07:54' : '--:--'} icon={LogIn} color={C.green} /></div>
          <div style={{ width: 1, height: 40, background: C.line }} />
          <div className="grow"><TimeInfo label="Waktu Pulang" time={checkedOut ? '17:02' : '--:--'} icon={LogOut} color={C.navy} /></div>
        </div>
        <Gap h={8} />
        <div style={t(9, C.green, 700)}>{checkedIn ? '● Presensi masuk tercatat' : '● Valid via Geofence GPS'}</div>
        <Gap h={12} />
        <button className="btn btn-filled" style={{ height: 43, borderRadius: 9 }} onClick={onPresensi}>
          <UserCheck size={17} />
          {checkedOut ? 'Presensi Selesai' : checkedIn ? 'Presensi Pulang (Tersedia 17:00)' : 'Presensi Masuk'}
        </button>
      </AppCard>
      <Gap h={17} />

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={t(12, C.ink, 800)}>Ringkasan Bulan Ini (Maret)</span>
        <span style={t(9, C.muted)}>21 Hari Kerja</span>
      </div>
      <Gap h={9} />
      <div className="grid3">
        <StatCard title="Hadir" value="18" unit="Hari" foot="94.7% Laju" color={C.cyan} icon={CircleCheck} />
        <StatCard title="Terlambat" value="1" unit="Hari" foot="+8 Menit" color={C.orange} icon={Clock} />
        <StatCard title="Izin/Cuti" value="0" unit="Hari" foot="Sisa Cuti: 12" color={C.blue} icon={CalendarCheck} />
      </div>
      <Gap h={13} />

      <AppCard>
        <div className="row">
          <Building2 size={17} color={C.navy} />
          <span className="grow" style={{ marginLeft: 7, ...t(12, C.ink, 800) }}>Kantor Utama Esa Unggul</span>
          <StatusPill text="Aktif" color={C.green} />
        </div>
        <Gap h={8} />
        <div style={{ ...t(10, C.muted), lineHeight: 1.4 }}>Jl. Arjuna Utara No. 9, Kebon Jeruk, Jakarta Barat, DKI Jakarta 11510.</div>
        <Divider h={18} />
        <div className="row">
          <Radar size={14} color={C.muted} />
          <span style={{ marginLeft: 6, ...t(10, C.ink) }}>Radius Validasi: 50 Meter</span>
          <div className="grow" />
          <LocateFixed size={14} color={C.green} />
          <span style={{ marginLeft: 4, ...t(10, C.green, 700) }}>Anda: 12m</span>
        </div>
      </AppCard>
      <Gap h={15} />

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={t(12, C.ink, 800)}>Riwayat Presensi Terbaru</span>
        <button className="btn btn-text" onClick={onPresensi}><span style={t(10, C.navy)}>Lihat Semua ›</span></button>
      </div>
      <MiniHistoryCard date="Jumat, 07 Mar 2025" time="07:50" status="Hadir" color={C.cyan} out="17:05" />
      <Gap h={7} />
      <MiniHistoryCard date="Kamis, 06 Mar 2025" time="08:12" status="Terlambat" color={C.orange} out="17:02" />
    </div>
  );
}
