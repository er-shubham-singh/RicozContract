'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedCalendarAlertIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedRenewIcon
} from '../../../components/AnimatedIcons';

function initials(text = 'C') {
  const parts = String(text).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(text).slice(0, 2).toUpperCase();
}

function daysUntil(val) {
  if (!val) return null;
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / 86400000);
}

export default function RenewalsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/renewals')
      .then(({ data }) => setItems(data.renewals || []))
      .catch((error) => toast.error(error.userMessage || 'Could not load renewals.'))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    let within30 = 0;
    let within60 = 0;
    let totalVal = 0;
    for (const item of items) {
      totalVal += Number(item.contractValue || 0);
      const d = daysUntil(item.renewalDate || item.endDate);
      if (d !== null && d <= 30) within30 += 1;
      if (d !== null && d <= 60) within60 += 1;
    }
    return { within30, within60, totalVal };
  }, [items]);

  const currency = items[0]?.currency || 'INR';

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Renewals & Alerts"
        title="Renewals & alerts"
        subtitle="Contracts with an end date or renewal date coming up in the next 180 days."
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Upcoming (180d)</span>
            <span className="dx-hero-icon">
              <AnimatedCalendarClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{items.length}</div>
          <div className="dx-hero-trend">Tracked renewal dates</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Due Within 30d</span>
            <span className="dx-hero-icon">
              <AnimatedCalendarAlertIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{stats.within30}</div>
          <div className="dx-hero-trend">Immediate attention</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Due Within 60d</span>
            <span className="dx-hero-icon">
              <AnimatedRenewIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{stats.within60}</div>
          <div className="dx-hero-trend">Prepare renewal terms</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Value at Renewal</span>
            <span className="dx-hero-icon">
              <AnimatedChartIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{formatCurrency(stats.totalVal, currency)}</div>
          <div className="dx-hero-trend">Combined contract value</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="panel-heading">
          <div className="dx-card-title">
            <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
              <AnimatedCalendarClockIcon size={15} />
            </span>
            <div>
              <h2>Upcoming contract dates</h2>
              <p>Use this list to prepare renewal discussions and internal actions.</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading renewal records…</div>
        ) : items.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Contract</th>
                  <th>Counterparty</th>
                  <th>Value</th>
                  <th>End date</th>
                  <th>Renewal date</th>
                  <th>Countdown</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const days = daysUntil(item.renewalDate || item.endDate);
                  const urgent = days !== null && days <= 14;
                  const label =
                    days === null
                      ? '—'
                      : days < 0
                        ? `Overdue (${Math.abs(days)}d)`
                        : days === 0
                          ? 'Today'
                          : `In ${days}d`;
                  return (
                    <tr key={item._id}>
                      <td>
                        <strong>{item.name}</strong>
                        <small>{item.contractNumber}</small>
                      </td>
                      <td>
                        <span className="party-cell">
                          <span className="dx-avatar-circle" style={{ width: 28, height: 28, fontSize: 11 }}>
                            {initials(item.counterparty)}
                          </span>
                          <span>{item.counterparty}</span>
                        </span>
                      </td>
                      <td className="tabular-nums">
                        <strong style={{ fontSize: 13 }}>{formatCurrency(item.contractValue, item.currency)}</strong>
                      </td>
                      <td className="tabular-nums">{formatDate(item.endDate)}</td>
                      <td className="tabular-nums">{formatDate(item.renewalDate)}</td>
                      <td>
                        <span className={`urgency-pill ${urgent ? 'urgent' : ''}`}>{label}</span>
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
          <div className="empty-state">No contracts are due for renewal in the next 180 days.</div>
        )}
      </section>
    </div>
  );
}
