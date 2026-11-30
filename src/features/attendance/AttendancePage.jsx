import { useState } from 'react';
import { Calendar, ChevronDown, Clock, LogIn, LogOut, MapPin, RefreshCw, ShieldCheck, StickyNote } from 'lucide-react';
import { C } from '../../core/colors.js';
import { LiveClock, formatJam, formatTanggal } from '../../core/clock.jsx';
import AppCard from '../../shared/AppCard.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import TextInput from '../../shared/TextInput.jsx';
import GeofenceMap from './GeofenceMap.jsx';
import DataChip from './DataChip.jsx';
import ConfirmDialog from './ConfirmDialog.jsx';

export default function AttendancePage({ checkedIn, checkedOut, onCheckIn, onCheckOut }) {
  const [note, setNote] = useState('');
  const [, refresh] = useState(0);
  const [confirm, setConfirm] = useState(null); // { title, action }

  const closeConfirm = () => setConfirm(null);
  const runConfirm = () => { const { action } = confirm; closeConfirm(); action(); };

  return (
    <div className="two-col wide-left">
      <div className="stack">
        <AppCard>
          <LiveClock>
            {(now) => (
              <div className="row between wrap gap16">
                <div>
                  <div className="row gap8 strong"><Calendar size={16} color={C.muted} /> {formatTanggal(now)}</div>
                  <div className="muted sm" style={{ marginTop: 4 }}>Zona Waktu: Asia/Jakarta (WIB)</div>
                </div>
                <div className="clock-box">
                  <span className="clock">{formatJam(now)}</span>
                  <span className="clock-zone">WIB</span>
                </div>
              </div>
            )}
          </LiveClock>
        </AppCard>

        <AppCard>
          <GeofenceMap height={320} />
          <div className="row gap12" style={{ alignItems: 'flex-start', margin: '16px 0' }}>
            <MapPin size={20} color={C.navy} style={{ marginTop: 2 }} />
            <div className="grow">
              <div className="strong">Gedung Utama Lt. 3, Kampus Esa Unggul</div>
              <div className="muted sm">Jl. Arjuna Utara No. 9, Kebon Jeruk, Jakarta Barat 11510</div>
            </div>
          </div>
          <div className="grid2">
            <DataChip label="KOORDINAT LAT, LONG" value="-6.198428, 106.782115" />
            <DataChip label="STATUS SENSOR GPS" value="High Accuracy (±4m)" greenText />
          </div>
        </AppCard>
      </div>

      <div className="stack">
        <AppCard>
          <div className="row gap8">
            <Clock size={17} color={C.muted} />
            <h3 className="grow">Jadwal Shift Kerja</h3>
            <StatusPill text="Sesuai Roster" color={C.green} />
          </div>
          <div className="select-fake">
            <span>Shift Reguler (08:00 - 17:00 WIB)</span>
            <ChevronDown size={18} color={C.muted} />
          </div>
        </AppCard>

        <AppCard>
          <div className="row gap8">
            <StickyNote size={17} color={C.navy} />
            <h3>Catatan / Keterangan Kehadiran (Opsional)</h3>
          </div>
          <p className="muted sm" style={{ margin: '6px 0 12px' }}>
            Wajib diisi jika sedang penugasan WFH, dinas luar, atau izin terlambat.
          </p>
          <TextInput
            multiline
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tambah catatan jika WFH/dinas luar kota atau kendala..."
          />
        </AppCard>

        <div className="notice">
          <ShieldCheck size={20} color={C.navy} />
          <span>Lokasi Anda telah diverifikasi aman oleh server PresenTech tanpa deteksi Mock Location (GPS Palsu).</span>
        </div>

        <div className="stack-sm">
          <button
            className="btn btn-filled btn-lg"
            disabled={checkedIn}
            onClick={() => setConfirm({ title: 'Check-In Masuk', action: onCheckIn })}
          >
            <LogIn size={18} /> Check-In Masuk
          </button>
          <button
            className="btn btn-outlined btn-lg"
            disabled={!checkedIn || checkedOut}
            onClick={() => setConfirm({ title: 'Check-Out Pulang', action: onCheckOut })}
          >
            <LogOut size={18} /> Check-Out Pulang (Aktif Pukul 17:00)
          </button>
          <button className="link-btn center-link" onClick={() => refresh((n) => n + 1)}>
            <RefreshCw size={14} /> Muat ulang status lokasi
          </button>
        </div>
      </div>

      {confirm && <ConfirmDialog title={confirm.title} onCancel={closeConfirm} onConfirm={runConfirm} />}
    </div>
  );
}
