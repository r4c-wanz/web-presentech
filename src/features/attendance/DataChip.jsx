import { C, t } from '../../core/colors.js';

export default function DataChip({ label, value, greenText = false }) {
  return (
    <div style={{ padding: 8, background: C.bg, borderRadius: 7 }}>
      <div style={t(7, C.muted)}>{label}</div>
      <div style={{ marginTop: 4, ...t(9, greenText ? C.green : C.ink, 700) }}>{value}</div>
    </div>
  );
}
