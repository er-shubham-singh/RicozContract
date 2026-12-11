'use client';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '../../../lib/api';
import { formatDate, titleCase } from '../../../lib/format';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedCheckCircleIcon,
  AnimatedClipboardIcon,
  AnimatedShieldIcon,
  AnimatedUserPlusIcon,
  AnimatedUsersIcon
} from '../../../components/AnimatedIcons';

function initials(name = 'U') {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(name).slice(0, 2).toUpperCase();
}

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'employee' });

  async function load() {
    try {
      const { data } = await api.get('/users');
      setUsers(data.users || []);
    } catch (error) {
      toast.error(error.userMessage || 'Could not load users.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(event) {
    event.preventDefault();
    try {
      await api.post('/users', form);
      toast.success('User created. Share their sign-in details securely.');
      setForm({ name: '', email: '', password: '', role: 'employee' });
      setShowForm(false);
      await load();
    } catch (error) {
      toast.error(error.userMessage || 'Could not create user.');
    }
  }

  const roleCounts = useMemo(() => {
    let admins = 0;
    let legal = 0;
    let approvers = 0;
    for (const u of users) {
      if (['org_admin', 'super_admin'].includes(u.role)) admins += 1;
      else if (u.role === 'legal_manager') legal += 1;
      else if (u.role === 'approver') approvers += 1;
    }
    return { admins, legal, approvers };
  }, [users]);

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Users & Roles"
        title="Users & roles"
        subtitle="Manage members and permissions in your organization workspace."
        actions={
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <AnimatedUserPlusIcon size={16} /> Add user
          </button>
        }
      />

      <div className="dx-hero-grid">
        <div className="dx-hero-card dx-grad-purple">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Total Members</span>
            <span className="dx-hero-icon">
              <AnimatedUsersIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{users.length}</div>
          <div className="dx-hero-trend">Organization accounts</div>
        </div>

        <div className="dx-hero-card dx-grad-green">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Administrators</span>
            <span className="dx-hero-icon">
              <AnimatedShieldIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{roleCounts.admins}</div>
          <div className="dx-hero-trend">Full workspace access</div>
        </div>

        <div className="dx-hero-card dx-grad-cyan">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Legal Managers</span>
            <span className="dx-hero-icon">
              <AnimatedCheckCircleIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{roleCounts.legal}</div>
          <div className="dx-hero-trend">Agreement &amp; workflow leads</div>
        </div>

        <div className="dx-hero-card dx-grad-coral">
          <span className="dx-card-orb" />
          <span className="dx-card-orb-sm" />
          <div className="dx-hero-top">
            <span>Approvers</span>
            <span className="dx-hero-icon">
              <AnimatedClipboardIcon size={18} />
            </span>
          </div>
          <div className="dx-hero-value">{roleCounts.approvers}</div>
          <div className="dx-hero-trend">Decision &amp; sign-off reviewers</div>
        </div>
      </div>

      {showForm && (
        <form onSubmit={submit} className="dx-card invite-form">
          <h2>Add a team member</h2>
          <div className="form-grid">
            <label>
              Full name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Work email
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Temporary password
              <input
                type="password"
                minLength="10"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </label>
            <label>
              Role
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="employee">Employee</option>
                <option value="legal_manager">Legal Manager</option>
                <option value="approver">Approver</option>
              </select>
            </label>
          </div>
          <div className="form-footer">
            <span>Use a temporary password and ask the user to change it after first sign-in.</span>
            <button className="btn btn-primary">Create user</button>
          </div>
        </form>
      )}

      <section className="dx-card-flush">
        <div className="panel-heading">
          <div className="dx-card-title">
            <span className="dx-card-title-icon" style={{ color: '#6d4aff', background: '#f1effe' }}>
              <AnimatedUsersIcon size={15} />
            </span>
            <div>
              <h2>Organization members</h2>
              <p>{users.length} member accounts</p>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="empty-state">Loading team…</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Last login</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((member) => (
                  <tr key={member._id}>
                    <td>
                      <span className="party-cell">
                        <span className="dx-avatar-circle" style={{ width: 28, height: 28, fontSize: 11 }}>
                          {initials(member.name)}
                        </span>
                        <strong>{member.name}</strong>
                      </span>
                    </td>
                    <td>{member.email}</td>
                    <td>
                      <span className="dx-pill in_negotiation">{titleCase(member.role)}</span>
                    </td>
                    <td className="tabular-nums">{formatDate(member.lastLoginAt)}</td>
                    <td className="tabular-nums">{formatDate(member.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
