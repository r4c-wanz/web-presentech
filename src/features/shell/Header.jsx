import { Bell, User } from 'lucide-react';
import { C } from '../../core/colors.js';
import { useToast } from '../../core/Toast.jsx';

export default function Header({ title, subtitle, onProfile }) {
  const toast = useToast();
  return (
    <header className="header">
      <div className="grow">
        <h1>{title}</h1>
        <div className="muted sm">{subtitle}</div>
      </div>
      <button className="icon-btn" aria-label="Notifikasi" onClick={() => toast('Tidak ada notifikasi baru.')}>
        <Bell size={20} color={C.ink} />
      </button>
      <button className="user-chip" onClick={onProfile} aria-label="Buka profil">
        <span className="avatar" style={{ width: 36, height: 36, background: '#E7EFFC' }}>
          <User size={20} color={C.navy} />
        </span>
        <span className="user-chip-text">
          <b>Timothy Christopher</b>
          <span className="muted xs">Karyawan</span>
        </span>
      </button>
    </header>
  );
}
