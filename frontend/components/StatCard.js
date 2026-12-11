import Link from 'next/link';
import {
  AnimatedBriefcaseIcon,
  AnimatedCalendarAlertIcon,
  AnimatedClockIcon,
  AnimatedFileIcon,
  AnimatedRenewIcon
} from './AnimatedIcons';

const icons = {
  total: AnimatedFileIcon,
  active: AnimatedBriefcaseIcon,
  pending: AnimatedClockIcon,
  expiring: AnimatedCalendarAlertIcon,
  renewals: AnimatedRenewIcon
};

export default function StatCard({ label, value, type = 'total', hint, delta, href }) {
  const Icon = icons[type] || AnimatedFileIcon;

  const content = (
    <article className={`stat-card stat-${type}`}>
      <div className="stat-glow" aria-hidden="true" />
      <div className="stat-top">
        <span>{label}</span>
        <span className="stat-icon">
          <Icon size={18} />
        </span>
      </div>

      <div className="stat-number">{value ?? '—'}</div>

      <div className="stat-hint">
        <span>{hint}</span>
        {delta && <em className="stat-delta">{delta}</em>}
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="stat-card-link">
        {content}
      </Link>
    );
  }
  return content;
}
