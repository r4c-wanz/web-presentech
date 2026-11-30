import { useState } from 'react';
import { Briefcase, Building2, Contact, LogOut, Mail, User } from 'lucide-react';
import { C, t } from '../../core/colors.js';
import AppCard from '../../shared/AppCard.jsx';
import Dialog from '../../shared/Dialog.jsx';
import StatusPill from '../../shared/StatusPill.jsx';
import TopBar from '../../shared/TopBar.jsx';
import { Divider, Gap } from '../../shared/layout.jsx';
import ProfileRow from './ProfileRow.jsx';

export default function ProfilePage({ onLogout }) {
  const [askLogout, setAskLogout] = useState(false);

  return (
    <div className="page" style={{ padding: '14px 18px 24px' }}>
      <TopBar />
      <Gap h={22} />

      <AppCard>
        <div className="col" style={{ alignItems: 'center' }}>
          <div className="avatar" style={{ width: 78, height: 78, background: '#E6EEFF' }}>
            <User size={42} color={C.navy} />
          </div>
          <Gap h={10} />
          <div style={{ ...t(16, C.ink, 800), textAlign: 'center' }}>Timothy Christopher Suryadi</div>
          <Gap h={4} />
          <div style={t(11, C.muted)}>Karyawan • Teknik Informatika</div>
          <Gap h={12} />
          <StatusPill text="Akun Aktif" color={C.green} />
        </div>
      </AppCard>
      <Gap h={17} />

      <div style={t(13, C.ink, 800)}>Informasi Pengguna</div>
      <Gap h={9} />
      <AppCard>
        <ProfileRow icon={Contact} label="Nomor Induk Karyawan" value="20240801256" />
        <Divider h={20} />
        <ProfileRow icon={Mail} label="Email" value="timothy.suryadi@esaunggul.ac.id" />
        <Divider h={20} />
        <ProfileRow icon={Building2} label="Departemen" value="Teknik Informatika" />
        <Divider h={20} />
        <ProfileRow icon={Briefcase} label="Jabatan" value="Staff / Mahasiswa" />
      </AppCard>
      <Gap h={18} />

      <button className="btn btn-outlined btn-pill btn-danger" style={{ height: 46 }} onClick={() => setAskLogout(true)}>
        <LogOut size={17} /> Logout
      </button>

      {askLogout && (
        <Dialog
          title="Keluar dari akun?"
          onClose={() => setAskLogout(false)}
          actions={
            <>
              <button className="btn btn-text" onClick={() => setAskLogout(false)}>Batal</button>
              <button className="btn btn-filled btn-pill" onClick={onLogout}>Logout</button>
            </>
          }
        >
          Anda akan kembali ke halaman login PresenTech.
        </Dialog>
      )}
    </div>
  );
}
