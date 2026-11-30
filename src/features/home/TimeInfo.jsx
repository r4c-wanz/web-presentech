export default function TimeInfo({ label, time, icon: Icon, color }) {
  return (
    <div className="time-info">
      <div className="muted sm">{label}</div>
      <div className="row gap8">
        <Icon size={18} color={color} />
        <span className="time-value">{time}</span>
        <span className="muted xs">WIB</span>
      </div>
    </div>
  );
}
