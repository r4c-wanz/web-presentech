import { C, t } from '../../core/colors.js';

export default function StatCard({ title, value, unit, foot, color, icon: Icon }) {
  return (
    <div className="stat" style={{ borderLeftColor: color }}>
      <div className="row">
        <span className="grow" style={t(9, C.muted)}>{title}</span>
        <Icon size={12} color={color} />
      </div>
      <div style={{ marginTop: 5, ...t(19, C.ink, 800) }}>{value}</div>
      <div style={t(8, C.muted)}>{unit}</div>
      <div style={{ marginTop: 5, ...t(8, color, 700) }}>{foot}</div>
    </div>
  );
}
