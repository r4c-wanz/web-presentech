export default function SummaryBox({ title, value, unit, color }) {
  return (
    <div className="summary-box" style={{ background: color }}>
      <div className="muted sm">{title}</div>
      <div className="stat-value">{value} <span className="muted sm">{unit}</span></div>
    </div>
  );
}
