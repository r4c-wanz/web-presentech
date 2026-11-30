import { Building2, Clock, ShieldCheck } from 'lucide-react';
import { C } from '../../core/colors.js';
import StatusPill from '../../shared/StatusPill.jsx';

const TimeCell = ({ value, color }) => (
  <span className="row gap8"><Clock size={14} color={color} /> {value}</span>
);

export default function HistoryTable({ rows }) {
  return (
    <div className="table-scroll">
      <table className="table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Total Durasi</th>
            <th>Lokasi</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.date}>
              <td>
                <div className="row gap12">
                  <div className="day-badge"><span>{r.day}</span><b>{r.number}</b></div>
                  <span className="strong">{r.date}</span>
                </div>
              </td>
              <td><TimeCell value={r.checkIn} color={C.green} /></td>
              <td><TimeCell value={r.checkOut} color={C.navy} /></td>
              <td><TimeCell value="9j 11m" color={C.muted} /></td>
              <td>
                <div className="row gap8"><Building2 size={14} color={C.muted} /> Kantor Utama</div>
                <div className="row gap8 xs strong" style={{ color: C.cyan, marginTop: 3 }}>
                  <ShieldCheck size={12} /> Geofence OK
                </div>
              </td>
              <td><StatusPill text={r.status} color={r.color} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <div className="empty">Tidak ada catatan presensi untuk filter ini.</div>}
    </div>
  );
}
