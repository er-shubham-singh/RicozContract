'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatDate } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedArrowUpRightIcon,
  AnimatedDownloadIcon,
  AnimatedFileIcon,
  AnimatedFolderIcon,
  AnimatedSearchIcon
} from '../../../components/AnimatedIcons';

export default function DocumentsPage() {
  const [contracts, setContracts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/contracts', { params: { limit: 100 } })
      .then(({ data }) => setContracts(data.contracts || []))
      .catch((error) => toast.error(error.userMessage || 'Could not load documents.'))
      .finally(() => setLoading(false));
  }, []);

  const allFiles = useMemo(() => {
    const list = [];
    for (const c of contracts) {
      for (const file of c.attachments || []) {
        list.push({
          ...file,
          contractId: c._id,
          contractName: c.name,
          contractNumber: c.contractNumber,
          counterparty: c.counterparty
        });
      }
    }
    return list.sort((a, b) => new Date(b.uploadedAt || 0) - new Date(a.uploadedAt || 0));
  }, [contracts]);

  const files = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allFiles.filter(
      (item) =>
        !q ||
        item.originalName?.toLowerCase().includes(q) ||
        item.contractName?.toLowerCase().includes(q) ||
        item.counterparty?.toLowerCase().includes(q)
    );
  }, [allFiles, search]);

  const totalSizeMb = useMemo(
    () => (allFiles.reduce((s, f) => s + Number(f.size || 0), 0) / 1024 / 1024).toFixed(2),
    [allFiles]
  );

  async function download(file) {
    try {
      const response = await api.get(
        `/contracts/${file.contractId}/documents/${encodeURIComponent(file.fileName)}`,
        { responseType: 'blob' }
      );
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

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Documents"
        title="Documents"
        subtitle="Search and download all PDF and Word attachments stored across your agreements."
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Files</span>
            <span className="dx-hero-icon">
              <AnimatedFolderIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{allFiles.length}</div>
          <div className="dx-hero-trend">Stored in document vault</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Linked Contracts</span>
            <span className="dx-hero-icon">
              <AnimatedFileIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{new Set(allFiles.map((f) => f.contractId)).size}</div>
          <div className="dx-hero-trend">With attached documents</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Vault Size</span>
            <span className="dx-hero-icon">
              <AnimatedDownloadIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{totalSizeMb} MB</div>
          <div className="dx-hero-trend">PDF &amp; Word attachments</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Matching Results</span>
            <span className="dx-hero-icon">
              <AnimatedSearchIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{files.length}</div>
          <div className="dx-hero-trend">Filtered file count</div>
        </div>
      </div>

      <section className="dx-card-flush">
        <div className="filter-row">
          <div className="search-field">
            <AnimatedSearchIcon size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search file name, contract, or counterparty…"
            />
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading documents…</div>
        ) : files.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>File</th>
                  <th>Agreement</th>
                  <th>Counterparty</th>
                  <th>Size</th>
                  <th>Uploaded</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file) => {
                  const ext = (file.originalName?.split('.').pop() || 'DOC').toUpperCase().slice(0, 4);
                  return (
                    <tr key={`${file.contractId}-${file.fileName}`}>
                      <td>
                        <span className="party-cell">
                          <span className="attachment-icon" style={{ width: 32, height: 32, fontSize: 9 }}>
                            {ext}
                          </span>
                          <strong>{file.originalName}</strong>
                        </span>
                      </td>
                      <td>
                        <strong>{file.contractName}</strong>
                        <small>{file.contractNumber}</small>
                      </td>
                      <td>{file.counterparty}</td>
                      <td className="tabular-nums">{(Number(file.size || 0) / 1024 / 1024).toFixed(2)} MB</td>
                      <td className="tabular-nums">{formatDate(file.uploadedAt)}</td>
                      <td>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <button type="button" className="table-action" onClick={() => download(file)} title="Download file">
                            <AnimatedDownloadIcon size={16} />
                          </button>
                          <Link href={`/contracts/${file.contractId}`} className="table-action" title="Open parent contract">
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
          <div className="empty-state">
            No documents uploaded yet. Open any contract in{' '}
            <Link href="/contracts" className="dx-link">
              All Contracts
            </Link>{' '}
            to upload PDF or Word attachments.
          </div>
        )}
      </section>
    </div>
  );
}
