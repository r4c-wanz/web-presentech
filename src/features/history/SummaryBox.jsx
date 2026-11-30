import { C, t } from '../../core/colors.js';

export default function SummaryBox({ title, value, unit, color }) {
  return (
    <div style={{ padding: 9, background: color, borderRadius: 8, textAlign: 'center' }}>
      <div style={t(8, C.muted)}>{title}</div>
      <div style={{ marginTop: 4, ...t(17, C.ink, 800) }}>{value}</div>
      <div style={t(8, C.muted)}>{unit}</div>
    </div>
  );
}
