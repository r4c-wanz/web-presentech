export default function StatCard({ title, value, unit, foot, color, icon: Icon }) {
  return (
    <div className="stat" style={{ borderLeftColor: color }}>
      <div className="row between">
        <span className="muted sm">{title}</span>
        <Icon size={18} color={color} />
      </div>
      <div className="stat-value">{value} <span className="muted sm">{unit}</span></div>
      <div className="sm strong" style={{ color }}>{foot}</div>
    </div>
  );
}
