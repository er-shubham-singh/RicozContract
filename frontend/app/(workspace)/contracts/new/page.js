'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../../lib/api';
import WorkspacePageHeader from '../../../../components/WorkspacePageHeader';
import { AnimatedArrowLeftIcon, AnimatedSaveIcon } from '../../../../components/AnimatedIcons';

const initial = {
  name: '',
  type: 'Services Agreement',
  counterparty: '',
  contractValue: '0',
  currency: 'INR',
  startDate: '',
  endDate: '',
  renewalDate: '',
  department: 'General',
  priority: 'medium',
  description: ''
};

export default function NewContractPage() {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const { data } = await api.post('/contracts', { ...form, contractValue: Number(form.contractValue || 0) });
      toast.success('Contract draft created.');
      router.push(`/contracts/${data.contract._id}`);
    } catch (error) {
      toast.error(error.userMessage || 'Unable to create contract.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section={[{ label: 'Contracts', href: '/contracts' }, { label: 'Create Contract' }]}
        title="Create contract"
        subtitle="Add the key details for a new agreement. You can submit it for approval later."
        actions={
          <Link href="/contracts" className="btn btn-secondary">
            <AnimatedArrowLeftIcon size={15} /> Back to contracts
          </Link>
        }
      />

      <form className="dx-card form-panel" onSubmit={submit}>
        <div className="form-section-title">
          <span>01</span>
          <div>
            <h2>Contract details</h2>
            <p>Basic information and agreement category.</p>
          </div>
        </div>
        <div className="form-grid">
          <label className="full-field">
            Contract name *
            <input
              required
              minLength="2"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="e.g. IT Services Agreement"
            />
          </label>
          <label>
            Contract type
            <select value={form.type} onChange={(e) => update('type', e.target.value)}>
              {[
                'Services Agreement',
                'NDA',
                'Software License',
                'Supply Agreement',
                'Lease Agreement',
                'Employment Agreement',
                'Consulting Agreement',
                'General Agreement'
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Counterparty *
            <input
              required
              minLength="2"
              value={form.counterparty}
              onChange={(e) => update('counterparty', e.target.value)}
              placeholder="Company or party name"
            />
          </label>
          <label>
            Contract value
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.contractValue}
              onChange={(e) => update('contractValue', e.target.value)}
            />
          </label>
          <label>
            Currency
            <select value={form.currency} onChange={(e) => update('currency', e.target.value)}>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </label>
          <label>
            Department
            <input
              value={form.department}
              onChange={(e) => update('department', e.target.value)}
              placeholder="e.g. Operations"
            />
          </label>
          <label>
            Priority
            <select value={form.priority} onChange={(e) => update('priority', e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </label>
        </div>

        <div className="form-section-title spaced">
          <span>02</span>
          <div>
            <h2>Dates &amp; terms</h2>
            <p>Set the start, end, and renewal dates when known.</p>
          </div>
        </div>
        <div className="form-grid">
          <label>
            Start date
            <input type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)} />
          </label>
          <label>
            End date
            <input type="date" value={form.endDate} onChange={(e) => update('endDate', e.target.value)} />
          </label>
          <label>
            Renewal date
            <input type="date" value={form.renewalDate} onChange={(e) => update('renewalDate', e.target.value)} />
          </label>
          <label className="full-field">
            Description
            <textarea
              rows="4"
              maxLength="5000"
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Summarize the purpose and key terms of this agreement…"
            />
          </label>
        </div>

        <div className="form-footer">
          <span>New contracts are saved as drafts.</span>
          <div>
            <Link href="/contracts" className="btn btn-ghost">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <AnimatedSaveIcon size={16} /> {busy ? 'Saving…' : 'Save draft'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
