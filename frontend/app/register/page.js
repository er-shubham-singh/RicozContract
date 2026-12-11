'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import SiteNav from '../../components/SiteNav';
import { useAuth } from '../../context/AuthContext';
import { AnimatedArrowLeftIcon, AnimatedArrowRightIcon, AnimatedBuildingIcon, AnimatedSparklesIcon } from '../../components/AnimatedIcons';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ organizationName: '', name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await register(form);
      toast.success('Your organization workspace is ready.');
      router.replace(result.redirectTo || '/dashboard');
    } catch (error) {
      toast.error(error.userMessage || 'Unable to create your workspace.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <SiteNav />
      <main className="auth-page">
        <div className="auth-card">
          <Link href="/" className="back-link">
            <AnimatedArrowLeftIcon size={15} /> Back to website
          </Link>
          <div className="dx-app-icon green" style={{ width: 46, height: 46, marginBottom: 16 }}>
            <AnimatedBuildingIcon size={22} />
          </div>
          <div className="eyebrow">
            <AnimatedSparklesIcon size={12} /> GET STARTED
          </div>
          <h1>Create your workspace</h1>
          <p>Register your organization and invite teammates after setup.</p>
          <form onSubmit={submit} className="auth-form">
            <label>
              Organization name
              <input
                required
                minLength="2"
                placeholder="Acme Technologies Pvt. Ltd."
                value={form.organizationName}
                onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
              />
            </label>
            <label>
              Your full name
              <input
                required
                minLength="2"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Work email
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                minLength="10"
                placeholder="At least 10 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-full" disabled={busy}>
              {busy ? 'Creating workspace…' : 'Create workspace'} {!busy && <AnimatedArrowRightIcon size={16} />}
            </button>
            <small className="form-footnote">
              By continuing, you confirm that you are authorized to create this workspace.
            </small>
          </form>
          <div className="auth-bottom">
            Already registered? <Link href="/login">Sign in</Link>
          </div>
        </div>
      </main>
    </>
  );
}
