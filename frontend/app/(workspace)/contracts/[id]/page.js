'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../../lib/api';
import { formatCurrency, formatDate, titleCase } from '../../../../lib/format';
import { useAuth } from '../../../../context/AuthContext';
import WorkspacePageHeader from '../../../../components/WorkspacePageHeader';
import {
  AnimatedArrowLeftIcon,
  AnimatedBriefcaseIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedDownloadIcon,
  AnimatedFileIcon,
  AnimatedFolderIcon,
  AnimatedRenewIcon,
  AnimatedSendIcon,
  AnimatedTrashIcon,
  AnimatedUploadIcon
} from '../../../../components/AnimatedIcons';

export default function ContractDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { data } = await api.get(`/contracts/${id}`);
      setContract(data.contract);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load this contract.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function submitForApproval() {
    setBusy(true);
    try {
      await api.post(`/contracts/${id}/submit`);
      toast.success('Contract submitted for approval.');
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Could not submit contract.');
    } finally {
      setBusy(false);
    }
  }

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append('document', file);
    setBusy(true);
    try {
      await api.post(`/contracts/${id}/documents`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Document uploaded.');
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Could not upload document.');
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  }

  async function download(file) {
    try {
      const response = await api.get(`/contracts/${id}/documents/${encodeURIComponent(file.fileName)}`, {
        responseType: 'blob'
      });
      const url = URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = file.originalName;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error(error.userMessage || 'Could not download document.');
    }
  }

  async function removeContract() {
    if (!window.confirm('Delete this draft contract? This cannot be undone.')) return;
    try {
      await api.delete(`/contracts/${id}`);
      toast.success('Contract deleted.');
      router.replace('/contracts');
    } catch (error) {
      toast.error(error.userMessage || 'Could not delete contract.');
    }
  }

  if (loading) {
    return (
      <div className="loading-panel">
        <AnimatedRenewIcon size={20} />
        <span>Loading contract…</span>
      </div>
    );
  }

  if (!contract) {
    return (
      <div className="dx-card empty-state">
        Contract not found. <Link href="/contracts" className="dx-link">Return to contracts</Link>
      </div>
    );
  }

  const canSubmit = ['draft', 'in_negotiation', 'rejected'].includes(contract.status);
  const canDelete = ['org_admin', 'legal_manager'].includes(user?.role) && canSubmit;

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section={[{ label: 'Contracts', href: '/contracts' }, { label: contract.contractNumber }]}
        title={contract.name}
        subtitle={`${contract.contractNumber} · ${contract.counterparty}`}
        actions={
          <>
            <Link href="/contracts" className="btn btn-secondary">
              <AnimatedArrowLeftIcon size={15} /> Back
            </Link>
            {canSubmit && (
              <button className="btn btn-primary" onClick={submitForApproval} disabled={busy}>
                <AnimatedSendIcon size={16} /> Submit for approval
              </button>
            )}
            {canDelete && (
              <button className="btn btn-danger-ghost" onClick={removeContract}>
                <AnimatedTrashIcon size={16} /> Delete draft
              </button>
            )}
          </>
        }
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Contract Value</span>
            <span className="dx-hero-icon">
              <AnimatedChartIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{formatCurrency(contract.contractValue, contract.currency)}</div>
          <div className="dx-hero-trend">{contract.currency || 'INR'} agreement value</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Current Status</span>
            <span className="dx-hero-icon">
              <AnimatedBriefcaseIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value" style={{ fontSize: 20, textTransform: 'capitalize' }}>
            {(contract.status || 'draft').replaceAll('_', ' ')}
          </div>
          <div className="dx-hero-trend">{contract.department || 'General'} department</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Renewal / End Date</span>
            <span className="dx-hero-icon">
              <AnimatedCalendarClockIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value" style={{ fontSize: 20 }}>
            {formatDate(contract.renewalDate || contract.endDate)}
          </div>
          <div className="dx-hero-trend">Key milestone date</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Attachments</span>
            <span className="dx-hero-icon">
              <AnimatedFolderIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{contract.attachments?.length || 0}</div>
          <div className="dx-hero-trend">Stored files in vault</div>
        </div>
      </div>

      <div className="dx-2col">
        <section className="dx-card">
          <div className="dx-card-head">
            <div className="dx-card-title">
              <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
                <AnimatedFileIcon size={15} />
              </span>
              <h2>Contract overview</h2>
            </div>
            <span className={`dx-pill ${contract.status || 'draft'}`}>
              {(contract.status || 'draft').replaceAll('_', ' ')}
            </span>
          </div>

          <div className="detail-fields">
            <div>
              <small>Contract value</small>
              <strong className="tabular-nums">{formatCurrency(contract.contractValue, contract.currency)}</strong>
            </div>
            <div>
              <small>Contract type</small>
              <strong>{contract.type || '—'}</strong>
            </div>
            <div>
              <small>Department</small>
              <strong>{contract.department || '—'}</strong>
            </div>
            <div>
              <small>Priority</small>
              <strong>{titleCase(contract.priority)}</strong>
            </div>
            <div>
              <small>Start date</small>
              <strong className="tabular-nums">{formatDate(contract.startDate)}</strong>
            </div>
            <div>
              <small>End date</small>
              <strong className="tabular-nums">{formatDate(contract.endDate)}</strong>
            </div>
            <div>
              <small>Renewal date</small>
              <strong className="tabular-nums">{formatDate(contract.renewalDate)}</strong>
            </div>
            <div>
              <small>Created</small>
              <strong className="tabular-nums">{formatDate(contract.createdAt)}</strong>
            </div>
          </div>

          <div className="detail-description">
            <small>Description</small>
            <p>{contract.description || 'No description has been added.'}</p>
          </div>
        </section>

        <section className="dx-card">
          <div className="dx-card-head">
            <div className="dx-card-title">
              <span className="dx-card-title-icon" style={{ color: '#0ea5e9', background: '#eff6ff' }}>
                <AnimatedFolderIcon size={15} />
              </span>
              <h2>Documents</h2>
            </div>
            <label className="btn btn-secondary btn-small upload-button">
              <AnimatedUploadIcon size={15} /> Upload
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                hidden
                onChange={upload}
                disabled={busy}
              />
            </label>
          </div>

          <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--text-soft)' }}>
            PDF and Word files, maximum 10 MB each.
          </p>

          {contract.attachments?.length ? (
            <div className="attachment-list">
              {contract.attachments.map((file) => {
                const ext = (file.originalName?.split('.').pop() || 'DOC').toUpperCase().slice(0, 4);
                return (
                  <div key={file.fileName}>
                    <span className="attachment-icon">{ext}</span>
                    <span>
                      <strong>{file.originalName}</strong>
                      <small>
                        {(file.size / 1024 / 1024).toFixed(2)} MB · {formatDate(file.uploadedAt)}
                      </small>
                    </span>
                    <button className="icon-button" onClick={() => download(file)} title="Download">
                      <AnimatedDownloadIcon size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">No documents attached yet.</div>
          )}
        </section>
      </div>
    </div>
  );
}
