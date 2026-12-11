import { titleCase } from '../lib/format';

export default function StatusBadge({ status }) {
  const normalized = status || 'draft';
  return (
    <span className={`status-badge status-${normalized}`}>
      <span className="status-badge-dot" aria-hidden="true" />
      {titleCase(normalized)}
    </span>
  );
}
