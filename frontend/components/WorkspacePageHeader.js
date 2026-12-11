import Link from 'next/link';

export default function WorkspacePageHeader({ section, title, subtitle, actions }) {
  return (
    <div className="dx-header-row">
      <div>
        <div className="dx-crumb">
          <Link href="/dashboard" aria-label="Dashboard" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </Link>
          <span>&gt;</span>
          {Array.isArray(section) ? (
            section.map((item, idx) => (
              <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                {idx > 0 && <span>&gt;</span>}
                {item.href ? <Link href={item.href}>{item.label}</Link> : <strong>{item.label}</strong>}
              </span>
            ))
          ) : (
            <strong>{section}</strong>
          )}
        </div>
        <h1 className="dx-title">{title}</h1>
        {subtitle && <p className="dx-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </div>
  );
}
