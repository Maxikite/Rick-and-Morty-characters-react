import './StatusBadge.css';

function StatusBadge({ status }) {
  return (
    <span className={`status status-${status.toLowerCase()}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export default StatusBadge;
