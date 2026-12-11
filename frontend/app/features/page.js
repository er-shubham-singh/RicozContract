import Link from 'next/link';
import SiteNav from '../../components/SiteNav';
import {
  AnimatedArrowRightIcon,
  AnimatedBranchIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedFileIcon,
  AnimatedPenIcon,
  AnimatedShieldIcon,
  AnimatedSparklesIcon
} from '../../components/AnimatedIcons';

const cards = [
  ['Contract repository', 'Keep agreement records, counterparties, values, key dates, and documents in one searchable place.', AnimatedFileIcon, 'purple'],
  ['Negotiation management', 'Keep review comments and document revisions connected to the agreement.', AnimatedPenIcon, 'green'],
  ['Approval workflows', 'Assign review tasks and capture approval outcomes with timestamps.', AnimatedBranchIcon, 'amber'],
  ['Access controls', 'Organize work by organization and apply role-aware permissions.', AnimatedShieldIcon, 'violet'],
  ['Renewal tracking', 'See upcoming end dates and renewal windows before they become urgent.', AnimatedCalendarClockIcon, 'sky'],
  ['Portfolio reporting', 'Track contract statuses, approval queues, and upcoming renewals.', AnimatedChartIcon, 'rose']
];

export default function FeaturesPage() {
  return (
    <>
      <SiteNav />
      <main className="inner-page">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <AnimatedSparklesIcon size={13} /> RICOZCONTRACT FEATURES
            </div>
            <h1>
              Powerful tools for <span>complete contract control.</span>
            </h1>
            <p>Support the agreement lifecycle with a connected workspace for your business teams.</p>
          </div>
          <div className="feature-grid">
            {cards.map(([title, text, Icon, color]) => (
              <article className="feature-card" key={title}>
                <div className={`dx-app-icon ${color}`} style={{ width: 44, height: 44, marginBottom: 18 }}>
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="inner-cta">
            <h2>See how the workflow fits your team.</h2>
            <Link href="/register" className="btn btn-primary">
              Create a workspace <AnimatedArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
