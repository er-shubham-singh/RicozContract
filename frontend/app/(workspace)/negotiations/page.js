'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedChartIcon,
  AnimatedClockIcon,
  AnimatedMessageIcon,
  AnimatedPenIcon,
  AnimatedSearchIcon,
  AnimatedSendIcon
} from '../../../components/AnimatedIcons';

export default function NegotiationsPage() {
  const [contracts, setContracts] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const [contractsRes, approvalsRes] = await Promise.all([
        api.get('/contracts', { params: { limit: 100 } }),
        api.get('/approvals').catch(() => ({ data: { approvals: [] } }))
      ]);
      setContracts(contractsRes.data.contracts || []);
      setApprovals(approvalsRes.data.approvals || []);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load negotiation records.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function resubmit(id) {
    setBusyId(id);
    try {
      await api.post(`/contracts/${id}/submit`);
      toast.success('Agreement submitted for approval review.');
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Unable to submit agreement.');
    } finally {
      setBusyId(null);
    }
  }

  const feedbackByContract = useMemo(() => {
    const map = {};
    for (const a of approvals) {
      const cid = a.contractId?._id || a.contractId;
      if (cid && a.comment && !map[cid]) map[cid] = a;
    }
    return map;
  }, [approvals]);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contracts
      .filter((c) => ['in_negotiation', 'draft', 'rejected'].includes(c.status))
      .filter(
        (c) =>
          !q ||
          c.name?.toLowerCase().includes(q) ||
          c.counterparty?.toLowerCase().includes(q) ||
          c.contractNumber?.toLowerCase().includes(q)
      );
  }, [contracts, search]);

  const totalNegVal = useMemo(() => items.reduce((s, c) => s + Number(c.contractValue || 0), 0), [items]);
  const inNegCount = useMemo(() => items.filter((c) => c.status === 'in_negotiation').length, [items]);
  const draftCount = useMemo(() => items.filter((c) => c.status === 'draft').length, [items]);
  const currency = items[0]?.currency || contracts[0]?.currency || 'INR';

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Negotiations"
        title="Negotiations"
        subtitle="Active drafts, counterparty redlines, and agreements with requested revisions."
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Active Negotiations</span>
            <span className="dx-hero-icon">
              <AnimatedMessageIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{inNegCount}</div>
          <div className="dx-hero-trend">Counterparty redlines</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Open Drafts</span>
            <span className="dx-hero-icon">
              <AnimatedPenIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{draftCount}</div>
          <div className="dx-hero-trend">Ready to submit</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Queue</span>
            <span className="dx-hero-icon">
              <AnimatedClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{items.length}</div>
          <div className="dx-hero-trend">Requiring action</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Pipeline Value</span>
            <span className="dx-hero-icon">
              <AnimatedChartIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{formatCurrency(totalNegVal, currency)}</div>
          <div className="dx-hero-trend">In negotiation or draft</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="filter-row">
          <div className="search-field">
            <AnimatedSearchIcon size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agreements in negotiation or draft…"
            />
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading negotiation queue…</div>
        ) : items.length ? (
          <div className="approval-list">
            {items.map((contract) => {
              const latestFeedback = feedbackByContract[contract._id];
              return (
                <article key={contract._id} className="approval-item">
                  <div className="approval-doc-icon">
                    <AnimatedPenIcon size={19} />
                  </div>
                  <div className="approval-main">
                    <div className="approval-title">
                      <h3>{contract.name}</h3>
                      <span className={`dx-pill ${contract.status || 'draft'}`}>
                        {(contract.status || 'draft').replaceAll('_', ' ')}
                      </span>
                    </div>
                    <p>
                      {contract.contractNumber} · {contract.counterparty} · {contract.department || 'General'}
                    </p>
                    <div className="approval-meta">
                      <span className="tabular-nums">{formatCurrency(contract.contractValue, contract.currency)}</span>
                      <span>Updated: {formatDate(contract.updatedAt || contract.createdAt)}</span>
                      <span>Attachments: {contract.attachments?.length || 0}</span>
                    </div>
                    {latestFeedback?.comment && (
                      <p className="approval-comment">Reviewer note: “{latestFeedback.comment}”</p>
                    )}
                  </div>
                  <div className="approval-actions">
                    <div className="approval-action-buttons">
                      <button
                        type="button"
                        className="btn btn-small btn-primary"
                        onClick={() => resubmit(contract._id)}
                        disabled={busyId === contract._id}
                      >
                        <AnimatedSendIcon size={14} /> {busyId === contract._id ? 'Submitting…' : 'Send for approval'}
                      </button>
                      <Link href={`/contracts/${contract._id}`} className="btn btn-small btn-secondary">
                        Open record <AnimatedArrowUpRightIcon size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">No contracts are currently in negotiation or draft.</div>
        )}
      </section>
    </div>
  );
}
