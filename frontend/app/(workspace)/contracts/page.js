'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatCurrency, formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedBriefcaseIcon,
  AnimatedChartIcon,
  AnimatedClockIcon,
  AnimatedFileIcon,
  AnimatedPlusIcon,
  AnimatedSearchIcon,
  AnimatedSlidersIcon
} from '../../../components/AnimatedIcons';

function initials(text = 'C') {
  const parts = String(text).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(text).slice(0, 2).toUpperCase();
}

export default function ContractsPage() {
  const [contracts, setContracts] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/contracts', { params: { search, status, limit: 100 } });
      setContracts(data.contracts || []);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load contracts.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const initialSearch = new URLSearchParams(window.location.search).get('search');
    if (initialSearch) setSearch(initialSearch);
  }, []);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [search, status]);

  const totalVal = useMemo(
    () => contracts.reduce((sum, c) => sum + Number(c.contractValue || 0), 0),
    [contracts]
  );
  const activeCount = useMemo(
    () => contracts.filter((c) => ['active', 'executed'].includes(c.status)).length,
    [contracts]
  );
  const reviewCount = useMemo(
    () => contracts.filter((c) => ['in_negotiation', 'pending_approval', 'awaiting_signature'].includes(c.status)).length,
    [contracts]
  );
  const currency = contracts[0]?.currency || 'INR';

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="All Contracts"
        title="Contracts"
        subtitle="Search, filter, and manage every agreement across your organization."
        actions={
          <Link href="/contracts/new" className="btn btn-primary">
            <AnimatedPlusIcon size={16} /> Create contract
          </Link>
        }
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Matching Agreements</span>
            <span className="dx-hero-icon">
              <AnimatedFileIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{contracts.length}</div>
          <div className="dx-hero-trend">In current view</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Active &amp; Executed</span>
            <span className="dx-hero-icon">
              <AnimatedBriefcaseIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{activeCount}</div>
          <div className="dx-hero-trend">Live contracts</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>In Review / Queue</span>
            <span className="dx-hero-icon">
              <AnimatedClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{reviewCount}</div>
          <div className="dx-hero-trend">Pending sign-off or redline</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Filtered Value</span>
            <span className="dx-hero-icon">
              <AnimatedChartIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{formatCurrency(totalVal, currency)}</div>
          <div className="dx-hero-trend">Combined portfolio value</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="filter-row">
          <div className="search-field">
            <AnimatedSearchIcon size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contract, number, or counterparty…"
            />
          </div>
          <div className="select-field">
            <AnimatedSlidersIcon size={16} />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All statuses</option>
              {[
                'draft',
                'in_negotiation',
                'pending_approval',
                'approved',
                'awaiting_signature',
                'executed',
                'active',
                'expired',
                'terminated',
                'renewed',
                'rejected'
              ].map((item) => (
                <option key={item} value={item}>
                  {item.replaceAll('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Contract</th>
                <th>Counterparty</th>
                <th>Value</th>
                <th>Department</th>
                <th>End date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7">
                    <div className="empty-state">Loading contracts…</div>
                  </td>
                </tr>
              ) : contracts.length ? (
                contracts.map((contract) => (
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
                    <td>{contract.department || '—'}</td>
                    <td className="tabular-nums">{formatDate(contract.endDate)}</td>
                    <td>
                      <span className={`dx-pill ${contract.status || 'draft'}`}>
                        {(contract.status || 'draft').replaceAll('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <Link href={`/contracts/${contract._id}`} className="table-action" title="Open contract">
                        <AnimatedArrowUpRightIcon size={16} />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">
                    <div className="empty-state">No contracts match your filters.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
