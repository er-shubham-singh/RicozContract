'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate, titleCase } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedBranchIcon,
  AnimatedCheckCircleIcon,
  AnimatedClockIcon,
  AnimatedFileCheckIcon,
  AnimatedMessageIcon,
  AnimatedPenIcon,
  AnimatedPlusIcon,
  AnimatedRenewIcon,
  AnimatedSendIcon
} from '../../../components/AnimatedIcons';

const stages = [
  { key: 'draft', label: 'Drafting', icon: AnimatedPenIcon, grad: 'dx-grad-purple', desc: 'Initial authoring' },
  { key: 'in_negotiation', label: 'Negotiation', icon: AnimatedMessageIcon, grad: 'dx-grad-cyan', desc: 'Redlines & review' },
  { key: 'pending_approval', label: 'Pending Approval', icon: AnimatedClockIcon, grad: 'dx-grad-coral', desc: 'Sign-off queue' },
  { key: 'active', label: 'Active & Executed', icon: AnimatedFileCheckIcon, grad: 'dx-grad-green', desc: 'Live agreements' }
];

function initials(text = 'C') {
  const parts = String(text).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(text).slice(0, 2).toUpperCase();
}

export default function WorkflowsPage() {
  const [contracts, setContracts] = useState([]);
  const [activeStage, setActiveStage] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/contracts', { params: { limit: 100 } });
      setContracts(data.contracts || []);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load workflow stages.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submitForApproval(id) {
    setBusyId(id);
    try {
      await api.post(`/contracts/${id}/submit`);
      toast.success('Submitted into approval workflow.');
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Could not submit contract.');
    } finally {
      setBusyId(null);
    }
  }

  const stageCounts = useMemo(() => {
    const counts = { draft: 0, in_negotiation: 0, pending_approval: 0, approved: 0, active: 0 };
    for (const c of contracts) {
      if (c.status === 'executed' || c.status === 'active') counts.active += 1;
      else if (counts[c.status] !== undefined) counts[c.status] += 1;
    }
    return counts;
  }, [contracts]);

  const visibleContracts = useMemo(() => {
    if (activeStage === 'all') return contracts;
    if (activeStage === 'active') return contracts.filter((c) => ['active', 'executed'].includes(c.status));
    return contracts.filter((c) => c.status === activeStage);
  }, [contracts, activeStage]);

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Workflows"
        title="Workflows"
        subtitle="Monitor agreements across lifecycle stages and advance drafts into approval."
        actions={
          <Link href="/contracts/new" className="btn btn-primary">
            <AnimatedPlusIcon size={16} /> Start new workflow
          </Link>
        }
      />

      <div className="dx-hero-grid">
        {stages.map((stage) => {
          const Icon = stage.icon;
          const isSelected = activeStage === stage.key;
          return (
            <button
              type="button"
              key={stage.key}
              onClick={() => setActiveStage(isSelected ? 'all' : stage.key)}
              className={`dx-hero-card ${stage.grad}`}
              style={{
                textAlign: 'left',
                border: isSelected ? '2px solid var(--text)' : 0
              }}
            >
              <span className="dx-card-orb" />
              <span className="dx-card-orb-sm" />
              <div className="dx-hero-top">
                <span>{stage.label}</span>
                <span className="dx-hero-icon">
                  <Icon size={18} />
                </span>
              </div>
              <div className="dx-hero-value">{stageCounts[stage.key]}</div>
              <div className="dx-hero-trend">
                <span>{stage.desc}</span>
                <span style={{ marginLeft: 'auto', opacity: 0.85 }}>{isSelected ? 'Filtered ✓' : 'Click to filter'}</span>
              </div>
            </button>
          );
        })}
      </div>

      <section className="dx-card-flush">
        <div className="panel-heading">
          <div className="dx-card-title">
            <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
              <AnimatedBranchIcon size={15} />
            </span>
            <div>
              <h2>{activeStage === 'all' ? 'All agreements in workflow' : `${titleCase(activeStage)} stage`}</h2>
              <p>{visibleContracts.length} agreement(s) matching current stage selection.</p>
            </div>
          </div>
          {activeStage !== 'all' && (
            <button type="button" className="btn btn-secondary btn-small" onClick={() => setActiveStage('all')}>
              <AnimatedCheckCircleIcon size={14} /> Show all stages
            </button>
          )}
        </div>

        {loading ? (
          <div className="empty-state">
            <AnimatedRenewIcon size={18} /> Loading workflow records…
          </div>
        ) : visibleContracts.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Contract</th>
                  <th>Counterparty</th>
                  <th>Value</th>
                  <th>Updated</th>
                  <th>Stage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleContracts.map((contract) => {
                  const canSubmit = ['draft', 'in_negotiation', 'rejected'].includes(contract.status);
                  return (
                    <tr key={contract._id}>
                      <td>
                        <strong>{contract.name}</strong>
                        <small>{contract.contractNumber}</small>
                      </td>
                      <td>
                        <span className="party-cell">
                          <span className="dx-avatar-circle" style={{ width: 28, height: 28, fontSize: 11 }}>
                            {initials(contract.counterparty)}
                          </span>
                          <span>{contract.counterparty}</span>
                        </span>
                      </td>
                      <td className="tabular-nums">
                        <strong style={{ fontSize: 13 }}>{formatCurrency(contract.contractValue, contract.currency)}</strong>
                      </td>
                      <td className="tabular-nums">{formatDate(contract.updatedAt || contract.createdAt)}</td>
                      <td>
                        <span className={`dx-pill ${contract.status || 'draft'}`}>
                          {(contract.status || 'draft').replaceAll('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          {canSubmit && (
                            <button
                              type="button"
                              className="btn btn-small btn-secondary"
                              onClick={() => submitForApproval(contract._id)}
                              disabled={busyId === contract._id}
                            >
                              <AnimatedSendIcon size={13} /> {busyId === contract._id ? 'Sending…' : 'Submit'}
                            </button>
                          )}
                          <Link href={`/contracts/${contract._id}`} className="table-action" title="Open contract">
                            <AnimatedArrowUpRightIcon size={16} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">No contracts in this workflow stage yet.</div>
        )}
      </section>
    </div>
  );
}
