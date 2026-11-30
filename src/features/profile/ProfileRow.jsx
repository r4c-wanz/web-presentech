import { C, t } from '../../core/colors.js';

export default function ProfileRow({ icon: Icon, label, value }) {
  return (
    <div className="row" style={{ gap: 10 }}>
      <Icon size={17} color={C.navy} />
      <div className="grow">
        <div style={t(9, C.muted)}>{label}</div>
        <div style={{ marginTop: 3, ...t(11, C.ink, 700) }}>{value}</div>
      </div>
    </div>
  );
}
