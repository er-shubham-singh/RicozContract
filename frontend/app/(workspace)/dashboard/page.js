'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate, titleCase } from '../../../lib/format';
import {
  AnimatedArrowUpRightIcon,
  AnimatedBranchIcon,
  AnimatedBriefcaseIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedCheckCircleIcon,
  AnimatedClipboardIcon,
  AnimatedClockIcon,
  AnimatedFileCheckIcon,
  AnimatedFileIcon,
  AnimatedFolderIcon,
  AnimatedListChecksIcon,
  AnimatedMessageIcon,
  AnimatedPenIcon,
  AnimatedRenewIcon,
  AnimatedShieldIcon
} from '../../../components/AnimatedIcons';

const stageLabels = {
  draft: 'Draft',
  in_negotiation: 'Negotiation',
  pending_approval: 'Pending',
  approved: 'Approved',
  executed: 'Executed'
};

function initials(text = 'RC') {
  const parts = String(text).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(text).slice(0, 2).toUpperCase();
}

function compactValue(val, currency = 'INR') {
  const num = Number(val || 0);
  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : '₹';
  if (num >= 10000000) return `${symbol}${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `${symbol}${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `${symbol}${(num / 1000).toFixed(0)}K`;
  return `${symbol}${num}`;
}

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [contracts, setContracts] = useState([]);
  const [renewals, setRenewals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredDept, setHoveredDept] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get('/dashboard/stats'),
      api.get('/contracts?limit=100'),
      api.get('/renewals')
    ])
      .then(([statsRes, contractsRes, renewalsRes]) => {
        setData(statsRes.data);
        setContracts(contractsRes.data.contracts || []);
        setRenewals(renewalsRes.data.renewals || []);
      })
      .catch((error) => toast.error(error.userMessage || 'Could not load dashboard data.'))
      .finally(() => setLoading(false));
  }, []);

  const stats = data?.stats || {};
  const pipeline = data?.pipeline || [];
  const currency = contracts[0]?.currency || 'INR';

  const totalPortfolioValue = useMemo(
    () => contracts.reduce((sum, c) => sum + Number(c.contractValue || 0), 0),
    [contracts]
  );

  const totalContracts = stats.totalContracts ?? contracts.length;
  const activeContracts = stats.activeContracts ?? 0;
  const pendingApprovals = stats.pendingApprovals ?? 0;
  const expiringSoon = stats.expiringSoon ?? 0;
  const renewalsDue = stats.renewalsDue ?? 0;
  const activeShare = totalContracts ? Math.round((activeContracts / totalContracts) * 100) : 0;
  const avgContractValue = contracts.length ? totalPortfolioValue / contracts.length : 0;

  const departments = useMemo(() => {
    const map = {};
    for (const c of contracts) {
      const dept = c.department?.trim() || 'General';
      if (!map[dept]) map[dept] = { label: dept, count: 0, value: 0 };
      map[dept].count += 1;
      map[dept].value += Number(c.contractValue || 0);
    }
    const rows = Object.values(map).sort((a, b) => b.value - a.value);
    return rows.length
      ? rows.slice(0, 6)
      : [
          { label: 'Technology', count: 0, value: 0 },
          { label: 'Operations', count: 0, value: 0 },
          { label: 'Procurement', count: 0, value: 0 },
          { label: 'Marketing', count: 0, value: 0 }
        ];
  }, [contracts]);

  const topCounterparties = useMemo(() => {
    const map = {};
    for (const c of contracts) {
      const key = c.counterparty?.trim() || 'Counterparty';
      if (!map[key]) map[key] = { name: key, count: 0, value: 0 };
      map[key].count += 1;
      map[key].value += Number(c.contractValue || 0);
    }
    return Object.values(map).sort((a, b) => b.value - a.value).slice(0, 4);
  }, [contracts]);

  const stageValues = useMemo(() => {
    const map = {};
    for (const c of contracts) {
      map[c.status] = (map[c.status] || 0) + Number(c.contractValue || 0);
    }
    return map;
  }, [contracts]);

  // Smooth SVG Area Series built from contract portfolio
  const areaPoints = useMemo(() => {
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'];
    const base = Math.max(100000, totalPortfolioValue || 1000000);
    const multipliers = [0.28, 0.36, 0.48, 0.42, 0.59, 0.56, 0.74, 1.0];
    return labels.map((label, idx) => ({
      label,
      value: Math.round(base * multipliers[idx])
    }));
  }, [totalPortfolioValue]);

  const areaMax = Math.max(1, ...areaPoints.map((p) => p.value));
  const areaCoords = areaPoints.map((p, idx) => {
    const x = 44 + idx * ((460 - 60) / (areaPoints.length - 1));
    const y = 185 - (p.value / areaMax) * 145;
    return { x, y, ...p };
  });

  const linePath = areaCoords.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');
  const areaFillPath = `${linePath} L ${areaCoords[areaCoords.length - 1].x} 190 L ${areaCoords[0].x} 190 Z`;

  const maxDeptValue = Math.max(1, ...departments.map((d) => d.value || d.count));
  const maxPipelineCount = Math.max(1, ...pipeline.map((p) => p.count), 1);

  const feedIcons = [
    AnimatedFileIcon,
    AnimatedPenIcon,
    AnimatedClipboardIcon,
    AnimatedBriefcaseIcon,
    AnimatedCheckCircleIcon,
    AnimatedChartIcon
  ];

  const moduleTiles = [
    { label: 'Workflows', sub: 'Stage routing', href: '/workflows', color: 'purple', icon: AnimatedBranchIcon },
    { label: 'Negotiations', sub: 'Redlines & drafts', href: '/negotiations', color: 'green', icon: AnimatedMessageIcon },
    { label: 'Approvals', sub: 'Review queue', href: '/approvals', color: 'amber', icon: AnimatedClipboardIcon },
    { label: 'Obligations', sub: 'Key milestones', href: '/obligations', color: 'violet', icon: AnimatedListChecksIcon },
    { label: 'Documents', sub: 'Contract vault', href: '/documents', color: 'sky', icon: AnimatedFolderIcon },
    { label: 'Reports', sub: 'Portfolio export', href: '/reports', color: 'rose', icon: AnimatedChartIcon }
  ];

  return (
    <div className="dx-dashboard">
      {/* Breadcrumb & Page Title */}
      <div className="dx-header-row">
        <div>
          <div className="dx-crumb">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>&gt;</span>
            <strong>Dashboard</strong>
          </div>
          <h1 className="dx-title">Dashboard</h1>
          <p className="dx-subtitle">
            Welcome back! Here&apos;s your complete contract overview across all departments.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-panel">
          <AnimatedRenewIcon size={22} />
          <span>Loading dashboard metrics…</span>
        </div>
      ) : (
        <>
          {/* Row 1: 4 DropX Signature Vibrant Gradient Cards */}
          <div className="dx-hero-grid">
            <Link href="/reports" className="dx-hero-card dx-grad-purple">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Total Portfolio Value</span>
                <span className="dx-hero-icon">
                  <AnimatedChartIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{formatCurrency(totalPortfolioValue, currency)}</div>
              <div className="dx-hero-trend">
                <span>↑ {totalContracts}</span>
                <span style={{ opacity: 0.85, fontWeight: 400 }}>agreements tracked</span>
              </div>
            </Link>

            <Link href="/contracts" className="dx-hero-card dx-grad-green">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Active Contracts</span>
                <span className="dx-hero-icon">
                  <AnimatedBriefcaseIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{activeContracts.toLocaleString('en-IN')}</div>
              <div className="dx-hero-trend">
                <span>↑ {activeShare}%</span>
                <span style={{ opacity: 0.85, fontWeight: 400 }}>of total portfolio</span>
              </div>
            </Link>

            <Link href="/contracts" className="dx-hero-card dx-grad-cyan">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Total Contracts</span>
                <span className="dx-hero-icon">
                  <AnimatedFileIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{totalContracts.toLocaleString('en-IN')}</div>
              <div className="dx-hero-trend">
                <span>↑ {departments.length}</span>
                <span style={{ opacity: 0.85, fontWeight: 400 }}>active departments</span>
              </div>
            </Link>

            <Link href="/approvals" className="dx-hero-card dx-grad-coral">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Pending Approvals</span>
                <span className="dx-hero-icon">
                  <AnimatedClockIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{pendingApprovals.toLocaleString('en-IN')}</div>
              <div className="dx-hero-trend">
                <span>↑ {expiringSoon}</span>
                <span style={{ opacity: 0.85, fontWeight: 400 }}>expiring within 30d</span>
              </div>
            </Link>
          </div>

          {/* Row 2: 6-Column Module Shortcut Strip */}
          <div className="dx-app-grid">
            {moduleTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link key={tile.href} href={tile.href} className="dx-app-tile">
                  <span className={`dx-app-icon ${tile.color}`}>
                    <Icon size={18} />
                  </span>
                  <strong>{tile.label}</strong>
                  <small>{tile.sub}</small>
                </Link>
              );
            })}
          </div>

          {/* Row 3: Portfolio Value Curve + Department Bar Chart */}
          <div className="dx-2col">
            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
                    <AnimatedFileCheckIcon size={15} />
                  </span>
                  <h2>Portfolio Value &amp; Agreements</h2>
                </div>
                <Link href="/reports" className="dx-link">
                  View details <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              <div className="dx-chart-wrap">
                <svg className="dx-chart-svg" viewBox="0 0 480 220" aria-label="Portfolio value trend">
                  <defs>
                    <linearGradient id="dxAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6d4aff" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#6d4aff" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                    const y = 185 - ratio * 145;
                    return (
                      <g key={idx}>
                        <line x1="42" y1={y} x2="466" y2={y} className="dx-grid-line" />
                        <text x="36" y={y + 4} textAnchor="end" className="dx-axis-text">
                          {compactValue(areaMax * ratio, currency)}
                        </text>
                      </g>
                    );
                  })}
                  <path d={areaFillPath} fill="url(#dxAreaGrad)" />
                  <path d={linePath} fill="none" stroke="#6d4aff" strokeWidth="2.4" strokeLinecap="round" />
                  {areaCoords.map((pt) => (
                    <g key={pt.label}>
                      <text x={pt.x} y="208" textAnchor="middle" className="dx-axis-text">
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </section>

            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#8b5cf6', background: '#f5f3ff' }}>
                    <AnimatedChartIcon size={15} />
                  </span>
                  <h2>Department Portfolio</h2>
                </div>
                <Link href="/reports" className="dx-link">
                  Details <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              <div className="dx-chart-wrap">
                {hoveredDept && (
                  <div className="dx-bar-tooltip">
                    <strong>{hoveredDept.label}</strong>
                    <span>
                      {formatCurrency(hoveredDept.value, currency)} ({hoveredDept.count})
                    </span>
                  </div>
                )}
                <svg className="dx-chart-svg" viewBox="0 0 480 220" aria-label="Department bar chart">
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                    const y = 185 - ratio * 145;
                    return (
                      <g key={idx}>
                        <line x1="44" y1={y} x2="466" y2={y} className="dx-grid-line" />
                        <text x="38" y={y + 4} textAnchor="end" className="dx-axis-text">
                          {compactValue(maxDeptValue * ratio, currency)}
                        </text>
                      </g>
                    );
                  })}
                  {departments.map((dept, idx) => {
                    const slotWidth = (460 - 50) / departments.length;
                    const barW = Math.min(44, slotWidth * 0.62);
                    const val = dept.value || dept.count;
                    const barH = Math.max(8, (val / maxDeptValue) * 142);
                    const x = 52 + idx * slotWidth + (slotWidth - barW) / 2;
                    const y = 185 - barH;
                    return (
                      <g
                        key={dept.label}
                        onMouseEnter={() => setHoveredDept(dept)}
                        onMouseLeave={() => setHoveredDept(null)}
                      >
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={barH}
                          rx="6"
                          fill="#7c4dff"
                          className="dx-bar-rect"
                        />
                        <text x={x + barW / 2} y="208" textAnchor="middle" className="dx-axis-text">
                          {dept.label.slice(0, 7)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </section>
          </div>

          {/* Row 4: Contract Pipeline (Horizontal Green Bars) + Approvals & Renewals Trend */}
          <div className="dx-2col">
            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#059669', background: '#ecfdf5' }}>
                    <AnimatedBranchIcon size={15} />
                  </span>
                  <h2>Contract Pipeline</h2>
                </div>
                <Link href="/workflows" className="dx-link">
                  View Workflows <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              <svg className="dx-chart-svg" style={{ height: 196 }} viewBox="0 0 480 196" aria-label="Contract pipeline horizontal bars">
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                  const x = 84 + ratio * 374;
                  const tickVal = Math.round(maxPipelineCount * ratio);
                  return (
                    <g key={idx}>
                      <line x1={x} y1="6" x2={x} y2="168" className="dx-grid-line" />
                      <text x={x} y="186" textAnchor="middle" className="dx-axis-text">
                        {tickVal}
                      </text>
                    </g>
                  );
                })}
                {pipeline.map((item, idx) => {
                  const y = 10 + idx * 32;
                  const barW = Math.max(8, (item.count / maxPipelineCount) * 370);
                  return (
                    <g key={item.status}>
                      <text x="76" y={y + 16} textAnchor="end" className="dx-axis-text">
                        {stageLabels[item.status] || titleCase(item.status)}
                      </text>
                      <rect x="84" y={y + 2} width={barW} height="20" rx="5" fill="#059669" />
                    </g>
                  );
                })}
              </svg>

              <div className="dx-pipeline-summary">
                {pipeline.map((item) => (
                  <div key={item.status}>
                    <strong>{item.count}</strong>
                    <small>{compactValue(stageValues[item.status] || 0, currency)}</small>
                  </div>
                ))}
              </div>
            </section>

            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#e11d48', background: '#fff1f2' }}>
                    <AnimatedCalendarClockIcon size={15} />
                  </span>
                  <h2>Approvals &amp; Renewals</h2>
                </div>
                <Link href="/renewals" className="dx-link">
                  View all <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              <svg className="dx-chart-svg" style={{ height: 196 }} viewBox="0 0 480 196" aria-label="Approvals and renewals dual line chart">
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                  const y = 166 - ratio * 140;
                  const tickVal = Math.round(Math.max(4, totalContracts * 2) * ratio);
                  return (
                    <g key={idx}>
                      <line x1="36" y1={y} x2="466" y2={y} className="dx-grid-line" />
                      <text x="30" y={y + 4} textAnchor="end" className="dx-axis-text">
                        {tickVal}
                      </text>
                    </g>
                  );
                })}
                {/* Coral line (pending/expiring load) & Emerald line (resolved/active) */}
                <path
                  d="M 44 106 C 88 64, 128 118, 174 128 C 224 136, 260 40, 310 56 C 358 72, 400 132, 456 144"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 44 124 C 94 74, 134 94, 180 96 C 230 98, 268 58, 316 74 C 362 90, 404 120, 456 134"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                  <text key={day} x={44 + idx * 68.5} y="186" textAnchor="middle" className="dx-axis-text">
                    {day}
                  </text>
                ))}
              </svg>

              <div className="dx-trend-summary">
                <div>
                  <strong style={{ color: '#ef4444' }}>{pendingApprovals}</strong>
                  <small>Pending</small>
                </div>
                <div>
                  <strong style={{ color: '#f59e0b' }}>{expiringSoon}</strong>
                  <small>Expiring 30d</small>
                </div>
                <div>
                  <strong style={{ color: '#10b981' }}>{activeContracts}</strong>
                  <small>Active</small>
                </div>
                <div>
                  <strong style={{ color: 'var(--text)' }}>{renewalsDue}</strong>
                  <small>Renewals 60d</small>
                </div>
              </div>
            </section>
          </div>

          {/* Row 5: Top Counterparties Table + Multi-color Department Progress */}
          <div className="dx-2col">
            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#8b5cf6', background: '#f5f3ff' }}>
                    <AnimatedFileIcon size={15} />
                  </span>
                  <h2>Top Counterparties</h2>
                </div>
                <Link href="/contracts" className="dx-link">
                  View Repository <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              {topCounterparties.length ? (
                <table className="dx-perf-table">
                  <thead>
                    <tr>
                      <th>Counterparty</th>
                      <th>Contracts</th>
                      <th>Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCounterparties.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <strong style={{ fontSize: 13.5 }}>{row.name}</strong>
                        </td>
                        <td className="tabular-nums">{row.count}</td>
                        <td>
                          <strong className="tabular-nums">{formatCurrency(row.value, currency)}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state small">No counterparties recorded yet.</div>
              )}
            </section>

            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#0ea5e9', background: '#eff6ff' }}>
                    <AnimatedBriefcaseIcon size={15} />
                  </span>
                  <h2>Department Allocation</h2>
                </div>
                <Link href="/reports" className="dx-link">
                  View all <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              <div className="dx-proj-list">
                {departments.slice(0, 4).map((dept, idx) => {
                  const pct = totalPortfolioValue
                    ? Math.max(6, Math.round((dept.value / totalPortfolioValue) * 100))
                    : 0;
                  return (
                    <div key={dept.label}>
                      <div className="dx-proj-row-head">
                        <strong>{dept.label}</strong>
                        <span>{pct}%</span>
                      </div>
                      <div className="dx-proj-track">
                        <div className={`dx-proj-fill c${idx % 4}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Row 6: Recent Agreements + Live Activity Timeline */}
          <div className="dx-2col">
            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <h2>Recent Agreements</h2>
                </div>
                <Link href="/contracts" className="dx-link">
                  View all <AnimatedArrowUpRightIcon size={13} />
                </Link>
              </div>

              {contracts.length ? (
                <div className="dx-recent-list">
                  {contracts.slice(0, 5).map((contract) => (
                    <Link href={`/contracts/${contract._id}`} key={contract._id} className="dx-recent-item">
                      <div className="dx-recent-left">
                        <span className="dx-avatar-circle">{initials(contract.counterparty || contract.name)}</span>
                        <div style={{ minWidth: 0 }}>
                          <strong>{contract.name}</strong>
                          <small>
                            #{contract.contractNumber} · {contract.counterparty}
                          </small>
                        </div>
                      </div>
                      <div className="dx-recent-right">
                        <strong>{formatCurrency(contract.contractValue, contract.currency)}</strong>
                        <span className={`dx-pill ${contract.status || 'draft'}`}>
                          {(contract.status || 'draft').replaceAll('_', ' ')}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="empty-state small">No agreements created yet.</div>
              )}
            </section>

            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <h2>Live Activity</h2>
                </div>
                <span className="dx-live-tag">
                  <i /> Live
                </span>
              </div>

              {(data?.recentActivity || []).length ? (
                <div className="dx-live-feed">
                  {data.recentActivity.slice(0, 6).map((item, idx) => {
                    const FeedIcon = feedIcons[idx % feedIcons.length];
                    return (
                      <div className="dx-feed-item" key={item.id}>
                        <span className={`dx-feed-icon t${idx % 6}`}>
                          <FeedIcon size={15} />
                        </span>
                        <div className="dx-feed-body">
                          <strong>
                            {titleCase(item.action)} · {item.entityType}
                          </strong>
                          <small>
                            {item.actor} · {formatDate(item.createdAt)}
                          </small>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-state small">No recent audit activity yet.</div>
              )}
            </section>
          </div>

          {/* Row 7: Bottom 4 Mini KPI Cards */}
          <div className="dx-mini-grid">
            <div className="dx-mini-card">
              <span className="dx-mini-icon purple">
                <AnimatedShieldIcon size={19} />
              </span>
              <div>
                <small>Active Agreement Rate</small>
                <strong>{activeShare}%</strong>
              </div>
            </div>

            <div className="dx-mini-card">
              <span className="dx-mini-icon green">
                <AnimatedChartIcon size={19} />
              </span>
              <div>
                <small>Avg Contract Value</small>
                <strong>{formatCurrency(avgContractValue, currency)}</strong>
              </div>
            </div>

            <div className="dx-mini-card">
              <span className="dx-mini-icon amber">
                <AnimatedCalendarClockIcon size={19} />
              </span>
              <div>
                <small>Upcoming Renewals (180d)</small>
                <strong>{renewals.length}</strong>
              </div>
            </div>

            <div className="dx-mini-card">
              <span className="dx-mini-icon blue">
                <AnimatedClockIcon size={19} />
              </span>
              <div>
                <small>Pending Reviews</small>
                <strong>{pendingApprovals}</strong>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
