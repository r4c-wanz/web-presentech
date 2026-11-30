import { useState } from 'react';
import { Building2, Contact, Eye, EyeOff, Fingerprint, Lock, LogIn } from 'lucide-react';
import { C, t } from '../../core/colors.js';
import { useToast } from '../../core/Toast.jsx';
import FieldLabel from '../../shared/FieldLabel.jsx';
import TextInput from '../../shared/TextInput.jsx';
import { Gap } from '../../shared/layout.jsx';

export default function LoginPage({ onLogin }) {
  const toast = useToast();
  const [email, setEmail] = useState('20240801254');
  const [pass, setPass] = useState('');
  const [remember, setRemember] = useState(false);
  const [obscure, setObscure] = useState(true);

  return (
    <div className="login">
      <div className="login-inner">
        <Gap h={34} />
        <div className="logo"><Building2 size={30} color="#fff" strokeWidth={2.2} /></div>
        <Gap h={12} />
        <div style={{ ...t(25, C.navy, 800), textAlign: 'center' }}>PresenTech</div>
        <Gap h={3} />
        <div style={{ ...t(11, C.muted), textAlign: 'center' }}>Workforce Time &amp; Attendance System</div>
        <Gap h={48} />

        <FieldLabel>Email / NIK Karyawan</FieldLabel>
        <TextInput
          icon={Contact}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Contoh: 20240801254 atau email@perusahaan"
        />
        <Gap h={18} />

        <FieldLabel>Kata Sandi</FieldLabel>
        <TextInput
          icon={Lock}
          type={obscure ? 'password' : 'text'}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Masukkan kata sandi akun"
          suffix={
            <button className="icon-btn" type="button" aria-label={obscure ? 'Tampilkan kata sandi' : 'Sembunyikan kata sandi'} onClick={() => setObscure(!obscure)}>
              {obscure ? <Eye size={19} color={C.muted} /> : <EyeOff size={19} color={C.muted} />}
            </button>
          }
        />
        <Gap h={10} />

        <div className="row">
          <label className="row" style={{ cursor: 'pointer', gap: 8 }}>
            <input type="checkbox" className="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            <span style={t(11, C.muted)}>Ingat Saya</span>
          </label>
          <div className="grow" />
          <button className="btn btn-text" type="button" onClick={() => toast('Hubungi administrator HR untuk reset kata sandi.')}>
            <span style={t(11, C.navy, 700)}>Lupa Kata Sandi?</span>
          </button>
        </div>
        <Gap h={12} />

        <button className="btn btn-filled" style={{ height: 49, borderRadius: 11, fontWeight: 700 }} onClick={onLogin}>
          <LogIn size={18} /> Masuk ke PresenTech
        </button>
        <Gap h={18} />

        <div className="row" style={{ gap: 12 }}>
          <div className="grow" style={{ height: 1, background: C.line }} />
          <span style={t(10, C.muted)}>ATAU</span>
          <div className="grow" style={{ height: 1, background: C.line }} />
        </div>
        <Gap h={18} />

        <button
          className="btn btn-outlined"
          style={{ height: 48, borderRadius: 11, background: '#F4FAFB', fontWeight: 600 }}
          onClick={() => toast('Fitur biometrik akan tersedia setelah autentikasi perangkat dikonfigurasi.')}
        >
          <Fingerprint size={22} color={C.navy} /> Masuk Cepat Biometrik
        </button>
        <Gap h={70} />

        <div style={{ padding: 12, background: '#F7FAFC', textAlign: 'center' }}>
          <div style={t(9, C.muted)}>Versi Aplikasi v1.0.0 • Universitas Esa Unggul Kelompok 7</div>
          <Gap h={4} />
          <div style={t(8, C.muted)}>Hak Cipta Terlindungi © 2025 PresenTech Mobile Platform</div>
        </div>
      </div>
    </div>
  );
}
