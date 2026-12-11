'use client';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedCheckCircleIcon,
  AnimatedCheckIcon,
  AnimatedClipboardIcon,
  AnimatedClockIcon,
  AnimatedMessageIcon,
  AnimatedXIcon
} from '../../../components/AnimatedIcons';

export default function ApprovalsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState({});
  const [busyId, setBusyId] = useState(null);

  async function load() {
    try {
      const { data } = await api.get('/approvals');
      setItems(data.approvals || []);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load approvals.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function decide(id, decision) {
    const comment = (comments[id] || '').trim();
    if (decision !== 'approved' && !comment) {
      toast.error('Please enter a review note before rejecting or requesting changes.');
      return;
    }
    setBusyId(id);
    try {
      await api.post(`/approvals/${id}/decision`, { decision, comment });
      toast.success(`Approval ${decision.replace('_', ' ')}.`);
      setComments((prev) => ({ ...prev, [id]: '' }));
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Could not process approval.');
    } finally {
      setBusyId(null);
    }
  }

  const counts = useMemo(() => {
    const res = { pending: 0, approved: 0, changes: 0, rejected: 0 };
    for (const item of items) {
      if (item.status === 'pending') res.pending += 1;
      else if (item.status === 'approved') res.approved += 1;
      else if (item.status === 'changes_requested') res.changes += 1;
      else if (item.status === 'rejected') res.rejected += 1;
    }
    return res;
  }, [items]);

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Approvals"
        title="Approvals"
        subtitle="Review agreements routed to you or your organization."
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Pending Reviews</span>
            <span className="dx-hero-icon">
              <AnimatedClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{counts.pending}</div>
          <div className="dx-hero-trend">Awaiting your decision</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Approved</span>
            <span className="dx-hero-icon">
              <AnimatedCheckCircleIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{counts.approved}</div>
          <div className="dx-hero-trend">Signed off cleanly</div>
        </div>

        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Changes Requested</span>
            <span className="dx-hero-icon">
              <AnimatedMessageIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{counts.changes}</div>
          <div className="dx-hero-trend">Sent back for revision</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Tasks</span>
            <span className="dx-hero-icon">
              <AnimatedClipboardIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{items.length}</div>
          <div className="dx-hero-trend">Audit-logged decisions</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="panel-heading">
          <div className="dx-card-title">
            <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
              <AnimatedClipboardIcon size={15} />
            </span>
            <div>
              <h2>Approval tasks</h2>
              <p>Every decision is recorded in the activity history.</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading approvals…</div>
        ) : items.length ? (
          <div className="approval-list">
            {items.map((item) => (
              <article key={item._id} className="approval-item">
                <div className="approval-doc-icon">
                  <AnimatedMessageIcon size={19} />
                </div>
                <div className="approval-main">
                  <div className="approval-title">
                    <h3>{item.contractId?.name || 'Contract unavailable'}</h3>
                    <span className={`dx-pill ${item.status || 'pending'}`}>
                      {(item.status || 'pending').replaceAll('_', ' ')}
                    </span>
                  </div>
                  <p>
                    {item.contractId?.contractNumber} · {item.contractId?.counterparty}
                  </p>
                  <div className="approval-meta">
                    <span className="tabular-nums">
                      {formatCurrency(item.contractId?.contractValue, item.contractId?.currency)}
                    </span>
                    <span>Assigned: {item.assignedTo?.name || 'You'}</span>
                    <span>Created: {formatDate(item.createdAt)}</span>
                  </div>
                  {item.comment && <p className="approval-comment">“{item.comment}”</p>}

                  {item.status === 'pending' && (
                    <div className="approval-inline-comment">
                      <input
                        value={comments[item._id] || ''}
                        onChange={(e) => setComments((prev) => ({ ...prev, [item._id]: e.target.value }))}
                        placeholder="Add review note (required for reject / changes)…"
                        aria-label="Approval comment"
                      />
                    </div>
                  )}
                </div>

                {item.status === 'pending' && (
                  <div className="approval-actions">
                    <div className="approval-action-buttons">
                      <button
                        className="btn btn-small btn-approve"
                        onClick={() => decide(item._id, 'approved')}
                        disabled={busyId === item._id}
                      >
                        <AnimatedCheckIcon size={15} /> Approve
                      </button>
                      <button
                        className="btn btn-small btn-reject"
                        onClick={() => decide(item._id, 'rejected')}
                        disabled={busyId === item._id}
                      >
                        <AnimatedXIcon size={15} /> Reject
                      </button>
                      <button
                        className="btn btn-small btn-secondary"
                        onClick={() => decide(item._id, 'changes_requested')}
                        disabled={busyId === item._id}
                      >
                        Request changes
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No approval tasks are assigned to your view.</div>
        )}
      </section>
    </div>
  );
}
