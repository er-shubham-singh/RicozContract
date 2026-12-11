'use client';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate, titleCase } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedBranchIcon,
  AnimatedBriefcaseIcon,
  AnimatedCalendarAlertIcon,
  AnimatedChartIcon,
  AnimatedClockIcon,
  AnimatedDownloadIcon,
  AnimatedFileIcon,
  AnimatedRenewIcon
} from '../../../components/AnimatedIcons';

export default function ReportsPage() {
  const [contracts, setContracts] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/contracts', { params: { limit: 100 } }), api.get('/dashboard/stats')])
      .then(([contractsRes, statsRes]) => {
        setContracts(contractsRes.data.contracts || []);
        setStats(statsRes.data.stats || {});
      })
      .catch((error) => toast.error(error.userMessage || 'Could not load report data.'))
      .finally(() => setLoading(false));
  }, []);

  const totalValue = useMemo(
    () => contracts.reduce((sum, c) => sum + Number(c.contractValue || 0), 0),
    [contracts]
  );
  const avgValue = contracts.length ? totalValue / contracts.length : 0;
  const currency = contracts[0]?.currency || 'INR';

  const byDepartment = useMemo(() => {
    const map = {};
    for (const c of contracts) {
      const key = c.department?.trim() || 'General';
      if (!map[key]) map[key] = { label: key, count: 0, value: 0 };
      map[key].count += 1;
      map[key].value += Number(c.contractValue || 0);
    }
    return Object.values(map).sort((a, b) => b.value - a.value);
  }, [contracts]);

  const byType = useMemo(() => {
    const map = {};
    for (const c of contracts) {
      const key = c.type?.trim() || 'General Agreement';
      if (!map[key]) map[key] = { label: key, count: 0, value: 0 };
      map[key].count += 1;
      map[key].value += Number(c.contractValue || 0);
    }
    return Object.values(map).sort((a, b) => b.count - a.count);
  }, [contracts]);

  function exportCsv() {
    if (!contracts.length) {
      toast.info('No contract rows available to export.');
      return;
    }
    const headers = [
      'Contract Number',
      'Name',
      'Type',
      'Counterparty',
      'Department',
      'Priority',
      'Value',
      'Currency',
      'Status',
      'Start Date',
      'End Date',
      'Renewal Date'
    ];
    const escape = (val) => `"${String(val ?? '').replaceAll('"', '""')}"`;
    const rows = contracts.map((c) => [
      c.contractNumber,
      c.name,
      c.type,
      c.counterparty,
      c.department,
      c.priority,
      c.contractValue,
      c.currency,
      c.status,
      formatDate(c.startDate),
      formatDate(c.endDate),
      formatDate(c.renewalDate)
    ]);
    const csv = [headers, ...rows].map((r) => r.map(escape).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ricozcontract-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Portfolio CSV exported.');
  }

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Reports"
        title="Reports"
        subtitle="Department spend, contract type mix, and exportable portfolio summaries."
        actions={
          <button type="button" className="btn btn-primary" onClick={exportCsv} disabled={loading}>
            <AnimatedDownloadIcon size={16} /> Export CSV
          </button>
        }
      />

      {loading ? (
        <div className="loading-panel">
          <AnimatedRenewIcon size={20} />
          <span>Generating portfolio report…</span>
        </div>
      ) : (
        <>
          <div className="dx-hero-grid">
            <div className="dx-hero-card dx-grad-purple">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Total Portfolio Value</span>
                <span className="dx-hero-icon">
                  <AnimatedChartIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{formatCurrency(totalValue, currency)}</div>
              <div className="dx-hero-trend">Across {contracts.length} contracts</div>
            </div>

            <div className="dx-hero-card dx-grad-green">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Average Contract Value</span>
                <span className="dx-hero-icon">
                  <AnimatedBriefcaseIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{formatCurrency(avgValue, currency)}</div>
              <div className="dx-hero-trend">Mean agreement size</div>
            </div>

            <div className="dx-hero-card dx-grad-cyan">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Pending Sign-off</span>
                <span className="dx-hero-icon">
                  <AnimatedClockIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{stats.pendingApprovals ?? 0}</div>
              <div className="dx-hero-trend">Awaiting review</div>
            </div>

            <div className="dx-hero-card dx-grad-coral">
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>Expiring Within 30d</span>
                <span className="dx-hero-icon">
                  <AnimatedCalendarAlertIcon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{stats.expiringSoon ?? 0}</div>
              <div className="dx-hero-trend">Immediate attention</div>
            </div>
          </div>

          <div className="dx-2col">
            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
                    <AnimatedChartIcon size={15} />
                  </span>
                  <h2>Spend by department</h2>
                </div>
              </div>
              <div className="dx-proj-list">
                {byDepartment.length ? (
                  byDepartment.map((dept, idx) => {
                    const pct = totalValue ? Math.max(5, Math.round((dept.value / totalValue) * 100)) : 0;
                    return (
                      <div key={dept.label}>
                        <div className="dx-proj-row-head">
                          <strong>
                            {dept.label} ({dept.count})
                          </strong>
                          <span>
                            {formatCurrency(dept.value, currency)} · {pct}%
                          </span>
                        </div>
                        <div className="dx-proj-track">
                          <div className={`dx-proj-fill c${idx % 4}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="empty-state small">No department records yet.</div>
                )}
              </div>
            </section>

            <section className="dx-card">
              <div className="dx-card-head">
                <div className="dx-card-title">
                  <span className="dx-card-title-icon" style={{ color: '#10b981', background: '#ecfdf5' }}>
                    <AnimatedBranchIcon size={15} />
                  </span>
                  <h2>Agreements by type</h2>
                </div>
              </div>
              {byType.length ? (
                <table className="dx-perf-table">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Count</th>
                      <th>Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {byType.map((typeItem) => (
                      <tr key={typeItem.label}>
                        <td>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <AnimatedFileIcon size={14} />
                            <strong>{titleCase(typeItem.label)}</strong>
                          </span>
                        </td>
                        <td className="tabular-nums">{typeItem.count}</td>
                        <td>
                          <strong className="tabular-nums">{formatCurrency(typeItem.value, currency)}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="empty-state small">No contract categories yet.</div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
