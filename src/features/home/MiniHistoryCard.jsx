import StatusPill from '../../shared/StatusPill.jsx';

export default function MiniHistoryCard({ date, time, status, color, out }) {
  return (
    <div className="list-row">
      <div className="grow">
        <div className="strong">{date}</div>
        <div className="muted sm">Masuk: {time} &nbsp; Pulang: {out}</div>
      </div>
      <StatusPill text={status} color={color} />
    </div>
  );
}
