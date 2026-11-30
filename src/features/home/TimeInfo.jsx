import { C, t } from '../../core/colors.js';

export default function TimeInfo({ label, time, icon: Icon, color }) {
  return (
    <div style={{ padding: '0 5px' }}>
      <div style={t(9, C.muted)}>{label}</div>
      <div className="row" style={{ marginTop: 5, gap: 5 }}>
        <Icon size={13} color={color} />
        <span style={t(17, C.ink, 800)}>{time}</span>
        <span style={{ ...t(8, C.muted), marginLeft: -2 }}> WIB</span>
      </div>
    </div>
  );
}
