import Logo from '../../shared/Logo.jsx';

export default function Sidebar({ items, tab, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Logo size={40} />
        <div className="brand-text">
          <div className="brand-name">PresenTech</div>
          <div className="muted xs">Karyawan Portal</div>
        </div>
      </div>

      <nav className="side-nav" aria-label="Navigasi utama">
        {items.map(({ label, icon: Icon }, i) => (
          <button
            key={label}
            className={`side-item ${tab === i ? 'selected' : ''}`}
            onClick={() => onSelect(i)}
            aria-current={tab === i ? 'page' : undefined}
            title={label}
          >
            <Icon size={20} strokeWidth={tab === i ? 2.3 : 1.8} />
            <span className="nav-label">{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-foot muted xs">
        <div>PresenTech v1.0.0</div>
        <div>Universitas Esa Unggul • Kelompok 2</div>
      </div>
    </aside>
  );
}
