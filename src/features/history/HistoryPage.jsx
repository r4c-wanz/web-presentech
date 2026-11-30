import { CalendarDays, Download, ShieldCheck } from 'lucide-react';
import { C, t } from '../../core/colors.js';
import { useToast } from '../../core/Toast.jsx';
import AppCard from '../../shared/AppCard.jsx';
import TopBar from '../../shared/TopBar.jsx';
import { Gap } from '../../shared/layout.jsx';
import SummaryBox from './SummaryBox.jsx';
import HistoryCard from './HistoryCard.jsx';

const LATE = 'Terlambat 12 Menit';
const FILTERS = ['Semua', 'Hadir', 'Terlambat', 'Izin/Cuti'];

const RECORDS = [
  { day: 'SEN', number: '10', date: 'Senin, 10 Mar 2025', checkIn: '07:54 WIB', checkOut: '17:05 WIB', status: 'Hadir', color: C.cyan },
  { day: 'JUM', number: '07', date: 'Jumat, 07 Mar 2025', checkIn: '08:12 WIB', checkOut: '17:02 WIB', status: LATE, color: C.orange },
  { day: 'KAM', number: '06', date: 'Kamis, 06 Mar 2025', checkIn: '07:48 WIB', checkOut: '17:15 WIB', status: 'Hadir', color: C.cyan },
  { day: 'RAB', number: '05', date: 'Rabu, 05 Mar 2025', checkIn: '07:50 WIB', checkOut: '17:00 WIB', status: 'Tepat Waktu', color: C.cyan },
];

export default function HistoryPage({ filter, onFilter }) {
  const toast = useToast();
  const shown = RECORDS.filter((r) =>
    filter === 'Semua' ||
    (filter === 'Hadir' && r.status !== LATE) ||
    (filter === 'Terlambat' && r.status === LATE));

  return (
    <div className="page" style={{ padding: '14px 18px 20px' }}>
      <TopBar />
      <Gap h={16} />

      <div className="row">
        <div className="grow">
          <div style={t(19, C.ink, 800)}>Riwayat Presensi</div>
          <div style={t(9, C.muted)}>Bab C.4 • Rekap Log Digital Karyawan</div>
        </div>
        <button
          className="btn btn-outlined btn-pill"
          style={{ height: 40, padding: '0 16px', width: 'auto', gap: 6 }}
          onClick={() => toast('Riwayat siap diekspor setelah backend dihubungkan.')}
        >
          <Download size={13} /> <span style={{ fontSize: 10 }}>Export</span>
        </button>
      </div>
      <Gap h={12} />

      <AppCard>
        <div className="row" style={{ gap: 7 }}>
          <CalendarDays size={15} color={C.navy} />
          <span style={t(11, C.ink, 800)}>Periode Presensi</span>
          <div className="grow" />
          <span style={t(10, C.muted)}>Maret 2025  ⌄</span>
        </div>
        <Gap h={12} />
        <div className="grid3" style={{ gap: 7 }}>
          <SummaryBox title="Total Hadir" value="20" unit="Hari" color="#EAF7FA" />
          <SummaryBox title="Terlambat" value="1" unit="Hari" color="#FFF7E5" />
          <SummaryBox title="Kehadiran" value="98%" unit="Rasio" color="#EEF2FF" />
        </div>
      </AppCard>
      <Gap h={13} />

      <div className="chips" role="group" aria-label="Filter riwayat">
        {FILTERS.map((v) => (
          <button key={v} className={`chip ${filter === v ? 'selected' : ''}`} aria-pressed={filter === v} onClick={() => onFilter(v)}>
            {v}
          </button>
        ))}
      </div>
      <Gap h={14} />

      <div className="row">
        <span style={t(12, C.ink, 800)}>Catatan Riwayat Presensi</span>
        <div className="grow" />
        <span style={t(9, C.muted)}>{shown.length} data terbaru</span>
      </div>
      <Gap h={9} />
      {shown.map((r) => (
        <div key={r.date} style={{ marginBottom: 9 }}>
          <HistoryCard {...r} />
        </div>
      ))}
      <Gap h={8} />
      <div className="row" style={{ justifyContent: 'center', gap: 5 }}>
        <ShieldCheck size={12} color={C.navy} />
        <span style={t(8, C.muted)}>Terverifikasi Kriptografi GPS PresenTech v2.4</span>
      </div>
    </div>
  );
}
