import { useState } from 'react';
import { ArrowLeft, Calendar, ChevronDown, Clock, LogIn, LogOut, MapPin, RefreshCw, ShieldCheck, StickyNote } from 'lucide-react';
import { C, t } from '../../core/colors.js';
import { LiveClock, formatJam, formatTanggal } from '../../core/clock.jsx';
import AppCard from '../../shared/AppCard.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import TextInput from '../../shared/TextInput.jsx';
import { Gap } from '../../shared/layout.jsx';
import GeofenceMap from './GeofenceMap.jsx';
import DataChip from './DataChip.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';

export default function AttendancePage({ checkedIn, checkedOut, onCheckIn, onCheckOut, onBack }) {
  const [note, setNote] = useState('');
  const [, refresh] = useState(0);
  const [confirm, setConfirm] = useState(null); // { title, action }

  const closeConfirm = () => setConfirm(null);
  const runConfirm = () => { const { action } = confirm; closeConfirm(); action(); };

  return (
    <div className="page" style={{ padding: '12px 18px 22px' }}>
      <div className="row">
        <button className="icon-btn" aria-label="Kembali" onClick={onBack}><ArrowLeft size={20} color={C.ink} /></button>
        <div className="grow">
          <div style={t(15, C.ink, 800)}>Presensi Geofencing</div>
          <div style={t(9, C.muted)}>PresenTech v2.4 • Modul Presensi C.3</div>
        </div>
        <button className="icon-btn" aria-label="Muat ulang" onClick={() => refresh((n) => n + 1)}><RefreshCw size={19} color={C.navy} /></button>
      </div>

      <AppCard>
        <LiveClock>
          {(now) => (
            <>
              <div className="row" style={{ gap: 7 }}>
                <Calendar size={13} color={C.muted} />
                <span style={t(10, C.ink, 700)}>{formatTanggal(now)}</span>
              </div>
              <div style={t(9, C.muted)}>Zona Waktu: Asia/Jakarta (WIB)</div>
              <Gap h={10} />
              <div style={{ display: 'flex', alignItems: 'flex-end', padding: '9px 12px', background: '#F1F5FF', borderRadius: 9 }}>
                <span style={{ ...t(27, C.navy, 800), fontVariantNumeric: 'tabular-nums', lineHeight: 1.2 }}>{formatJam(now)}</span>
                <span style={{ ...t(10, C.navy, 700), padding: '0 0 4px 4px' }}>WIB</span>
              </div>
            </>
          )}
        </LiveClock>
      </AppCard>
      <Gap h={10} />

      <AppCard>
        <GeofenceMap />
        <Gap h={12} />
        <div className="row" style={{ alignItems: 'flex-start', gap: 7 }}>
          <MapPin size={19} color={C.navy} />
          <div className="grow">
            <div style={t(11, C.ink, 800)}>Gedung Utama Lt. 3, Kampus Esa Unggul</div>
            <div style={t(9, C.muted)}>Jl. Arjuna Utara No. 9, Kebon Jeruk, Jakarta Barat 11510</div>
          </div>
        </div>
        <Gap h={12} />
        <div className="row" style={{ alignItems: 'stretch', gap: 7 }}>
          <div className="grow"><DataChip label="KOORDINAT LAT, LONG" value="-6.198428, 106.782115" /></div>
          <div className="grow"><DataChip label="STATUS SENSOR GPS" value="High Accuracy (±4m)" greenText /></div>
        </div>
      </AppCard>
      <Gap h={10} />

      <AppCard>
        <div className="row" style={{ gap: 6 }}>
          <Clock size={15} color={C.muted} />
          <span style={t(11, C.ink, 800)}>Jadwal Shift Kerja</span>
          <div className="grow" />
          <StatusPill text="Sesuai Roster" color={C.green} />
        </div>
        <Gap h={9} />
        <div className="row" style={{ padding: '12px 11px', border: `1px solid ${C.line}`, borderRadius: 8 }}>
          <span style={t(10, C.ink)}>Shift Reguler (08:00 - 17:00 WIB)</span>
          <div className="grow" />
          <ChevronDown size={17} color={C.muted} />
        </div>
      </AppCard>
      <Gap h={10} />

      <AppCard>
        <div className="row" style={{ gap: 6 }}>
          <StickyNote size={15} color={C.navy} />
          <span style={t(10, C.ink, 800)}>Catatan / Keterangan Kehadiran (Opsional)</span>
        </div>
        <Gap h={5} />
        <div style={t(9, C.muted)}>Wajib diisi jika sedang penugasan WFH, dinas luar, atau izin terlambat.</div>
        <Gap h={8} />
        <TextInput
          multiline
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tambah catatan jika WFH/dinas luar kota atau kendala..."
        />
      </AppCard>
      <Gap h={10} />

      <div className="row" style={{ padding: 12, background: '#EAF1FF', borderRadius: 10, gap: 8 }}>
        <ShieldCheck size={18} color={C.navy} />
        <div className="grow" style={{ ...t(9, C.navy), lineHeight: 1.35 }}>
          Lokasi Anda telah diverifikasi aman oleh server PresenTech tanpa deteksi Mock Location (GPS Palsu).
        </div>
      </div>
      <Gap h={12} />

      <button
        className="btn btn-filled"
        style={{ height: 46, borderRadius: 9 }}
        disabled={checkedIn}
        onClick={() => setConfirm({ title: 'Check-In Masuk', action: onCheckIn })}
      >
        <LogIn size={17} /> Check-In Masuk
      </button>
      <Gap h={8} />
      <button
        className="btn btn-outlined"
        style={{ height: 44, borderRadius: 9 }}
        disabled={!checkedIn || checkedOut}
        onClick={() => setConfirm({ title: 'Check-Out Pulang', action: onCheckOut })}
      >
        <LogOut size={16} /> Check-Out Pulang (Aktif Pukul 17:00)
      </button>

      {confirm && <ConfirmDialog title={confirm.title} onCancel={closeConfirm} onConfirm={runConfirm} />}
    </div>
  );
}
