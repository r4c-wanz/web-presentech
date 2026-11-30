// Latar = warna dengan opacity 10% (hex "1A").
export default function StatusPill({ text, color }) {
  return (
    <span className="pill" style={{ background: `${color}1A`, color }}>
      • {text}
    </span>
  );
}
