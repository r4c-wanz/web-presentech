import { C, t } from '../../core/colors.js';
import AppCard from '../../shared/AppCard.jsx';
import StatusPill from '../../shared/StatusPill.jsx';

export default function MiniHistoryCard({ date, time, status, color, out }) {
  return (
    <AppCard>
      <div className="row">
        <div className="grow">
          <div style={t(10, C.ink, 800)}>{date}</div>
          <div style={{ marginTop: 5, ...t(9, C.muted), whiteSpace: 'pre' }}>Masuk: {time}   Pulang: {out}</div>
        </div>
        <StatusPill text={status} color={color} />
      </div>
    </AppCard>
  );
}
