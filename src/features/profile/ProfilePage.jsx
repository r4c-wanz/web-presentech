import { useState } from 'react';
import { Briefcase, Building2, Contact, LogOut, Mail, User } from 'lucide-react';
import { C } from '../../core/colors.js';
import AppCard from '../../shared/AppCard.jsx';
import Dialog from '../../shared/Dialog.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import ProfileRow from './ProfileRow.jsx';

export default function ProfilePage({ onLogout }) {
  const [askLogout, setAskLogout] = useState(false);

  return (
    <div className="two-col narrow-left">
      <div className="stack">
        <AppCard>
          <div className="col center-col">
            <div className="avatar" style={{ width: 88, height: 88, background: '#E6EEFF' }}>
              <User size={46} color={C.navy} />
            </div>
            <div className="name" style={{ textAlign: 'center', marginTop: 14 }}>Timothy Christopher Suryadi</div>
            <div className="muted" style={{ margin: '4px 0 14px' }}>Karyawan • Teknik Informatika</div>
            <StatusPill text="Akun Aktif" color={C.green} />
          </div>
        </AppCard>
        <button className="btn btn-outlined btn-danger btn-lg" onClick={() => setAskLogout(true)}>
          <LogOut size={18} /> Logout
        </button>
      </div>

      <AppCard>
        <h3 style={{ marginBottom: 6 }}>Informasi Pengguna</h3>
        <div className="info-grid">
          <ProfileRow icon={Contact} label="Nomor Induk Karyawan" value="20240801256" />
          <ProfileRow icon={Mail} label="Email" value="timothy.suryadi@esaunggul.ac.id" />
          <ProfileRow icon={Building2} label="Departemen" value="Teknik Informatika" />
          <ProfileRow icon={Briefcase} label="Jabatan" value="Staff / Mahasiswa" />
        </div>
      </AppCard>

      {askLogout && (
        <Dialog
          title="Keluar dari akun?"
          onClose={() => setAskLogout(false)}
          actions={
            <>
              <button className="btn btn-text" onClick={() => setAskLogout(false)}>Batal</button>
              <button className="btn btn-filled" onClick={onLogout}>Logout</button>
            </>
          }
        >
          Anda akan kembali ke halaman login PresenTech.
        </Dialog>
      )}
    </div>
  );
}
