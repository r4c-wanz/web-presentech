import { CalendarDays, Download, ShieldCheck } from 'lucide-react';
import { C } from '../../core/colors.js';
import { useToast } from '../../core/Toast.jsx';
import AppCard from '../../shared/AppCard.jsx';
import SummaryBox from './SummaryBox.jsx';
import HistoryTable from './HistoryTable.jsx';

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
    <div className="stack">
      <div className="row between wrap gap12">
        <div className="row gap8">
          <CalendarDays size={18} color={C.navy} />
          <b>Periode Presensi</b>
          <span className="muted">Maret 2025 ⌄</span>
        </div>
        <button className="btn btn-outlined" style={{ width: 'auto' }} onClick={() => toast('Riwayat siap diekspor setelah backend dihubungkan.')}>
          <Download size={16} /> Export
        </button>
      </div>

      <div className="grid3">
        <SummaryBox title="Total Hadir" value="20" unit="Hari" color="#EAF7FA" />
        <SummaryBox title="Terlambat" value="1" unit="Hari" color="#FFF7E5" />
        <SummaryBox title="Kehadiran" value="98%" unit="Rasio" color="#EEF2FF" />
      </div>

      <AppCard className="flush">
        <div className="table-toolbar">
          <div className="chips" role="group" aria-label="Filter riwayat">
            {FILTERS.map((v) => (
              <button key={v} className={`chip ${filter === v ? 'selected' : ''}`} aria-pressed={filter === v} onClick={() => onFilter(v)}>
                {v}
              </button>
            ))}
          </div>
          <span className="muted sm">{shown.length} data terbaru</span>
        </div>
        <HistoryTable rows={shown} />
        <div className="table-foot row gap8 xs muted">
          <ShieldCheck size={14} color={C.navy} /> Terverifikasi Kriptografi GPS PresenTech v2.4
        </div>
      </AppCard>
    </div>
  );
}
