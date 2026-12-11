'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedCalendarAlertIcon,
  AnimatedCalendarClockIcon,
  AnimatedCheckCircleIcon,
  AnimatedListChecksIcon
} from '../../../components/AnimatedIcons';

function daysUntil(dateValue) {
  if (!dateValue) return null;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return null;
  return Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export default function ObligationsPage() {
  const [contracts, setContracts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/contracts', { params: { limit: 100 } })
      .then(({ data }) => setContracts(data.contracts || []))
      .catch((error) => toast.error(error.userMessage || 'Could not load obligations.'))
      .finally(() => setLoading(false));
  }, []);

  const allDated = useMemo(
    () =>
      contracts
        .filter((c) => c.startDate || c.endDate || c.renewalDate)
        .map((c) => {
          const targetDate = c.renewalDate || c.endDate || c.startDate;
          return { ...c, targetDate, days: daysUntil(targetDate) };
        })
        .sort((a, b) => (a.days ?? 9999) - (b.days ?? 9999)),
    [contracts]
  );

  const rows = useMemo(() => {
    if (filter === 'soon') return allDated.filter((item) => item.days !== null && item.days <= 30);
    if (filter === 'upcoming') return allDated.filter((item) => item.days !== null && item.days <= 90);
    if (filter === 'critical') return allDated.filter((item) => ['critical', 'high'].includes(item.priority));
    return allDated;
  }, [allDated, filter]);

  const due30 = useMemo(() => allDated.filter((i) => i.days !== null && i.days <= 30).length, [allDated]);
  const highPriority = useMemo(() => allDated.filter((i) => ['critical', 'high'].includes(i.priority)).length, [allDated]);

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Obligations"
        title="Obligations"
        subtitle="Track key start dates, renewal windows, and contractual expiry milestones."
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Milestones</span>
            <span className="dx-hero-icon">
              <AnimatedListChecksIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{allDated.length}</div>
          <div className="dx-hero-trend">Tracked dated agreements</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Due ≤ 30 Days</span>
            <span className="dx-hero-icon">
              <AnimatedCalendarAlertIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{due30}</div>
          <div className="dx-hero-trend">Immediate attention needed</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>High / Critical Priority</span>
            <span className="dx-hero-icon">
              <AnimatedCalendarClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{highPriority}</div>
          <div className="dx-hero-trend">Priority contract duties</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Currently Shown</span>
            <span className="dx-hero-icon">
              <AnimatedCheckCircleIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{rows.length}</div>
          <div className="dx-hero-trend">Active schedule filter</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="panel-heading">
          <div className="dx-card-title">
            <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
              <AnimatedListChecksIcon size={15} />
            </span>
            <div>
              <h2>Contractual date schedule</h2>
              <p>Ordered by nearest upcoming milestone or renewal obligation.</p>
            </div>
          </div>

          <div className="table-filter-chips">
            {[
              ['all', 'All Milestones'],
              ['soon', 'Due ≤ 30d'],
              ['upcoming', 'Next 90d'],
              ['critical', 'High / Critical']
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-chip ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading milestones…</div>
        ) : rows.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Agreement</th>
                  <th>Counterparty</th>
                  <th>Priority</th>
                  <th>Start date</th>
                  <th>End / Renewal</th>
                  <th>Timeline</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => {
                  const urgent = item.days !== null && item.days <= 14;
                  const timelineLabel =
                    item.days === null
                      ? '—'
                      : item.days < 0
                        ? `Overdue (${Math.abs(item.days)}d)`
                        : item.days === 0
                          ? 'Due today'
                          : `In ${item.days}d`;
                  return (
                    <tr key={item._id}>
                      <td>
                        <strong>{item.name}</strong>
                        <small>{item.contractNumber}</small>
                      </td>
                      <td>{item.counterparty}</td>
                      <td>
                        <span className="priority-pill">
                          <span className={`priority-dot ${item.priority || 'medium'}`} />
                          {item.priority || 'medium'}
                        </span>
                      </td>
                      <td className="tabular-nums">{formatDate(item.startDate)}</td>
                      <td className="tabular-nums">{formatDate(item.renewalDate || item.endDate)}</td>
                      <td>
                        <span className={`urgency-pill ${urgent ? 'urgent' : ''}`}>{timelineLabel}</span>
                      </td>
                      <td>
                        <span className={`dx-pill ${item.status || 'draft'}`}>
                          {(item.status || 'draft').replaceAll('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <Link href={`/contracts/${item._id}`} className="table-action" title="Open contract">
                          <AnimatedArrowUpRightIcon size={16} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">No dated obligations match this filter.</div>
        )}
      </section>
    </div>
  );
}
