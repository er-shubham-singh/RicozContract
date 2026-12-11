'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import SiteNav from '../../components/SiteNav';
import { AnimatedArrowLeftIcon, AnimatedArrowRightIcon, AnimatedLockIcon, AnimatedSparklesIcon } from '../../components/AnimatedIcons';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await login(form);
      const next = new URLSearchParams(window.location.search).get('next');
      const safeNext = next && next.startsWith('/') && !next.startsWith('//') ? next : result.redirectTo;
      router.replace(safeNext || '/dashboard');
      toast.success('Welcome back.');
    } catch (error) {
      toast.error(error.userMessage || 'Unable to sign in.');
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
          <div className="dx-app-icon purple" style={{ width: 46, height: 46, marginBottom: 16 }}>
            <AnimatedLockIcon size={22} />
          </div>
          <div className="eyebrow">
            <AnimatedSparklesIcon size={12} /> WELCOME BACK
          </div>
          <h1>Sign in to RicozContract</h1>
          <p>Access your organization’s contract workspace.</p>
          <form onSubmit={submit} className="auth-form">
            <label>
              Work email
              <input
                type="email"
                autoComplete="email"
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
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </label>
            <button type="submit" className="btn btn-primary btn-full" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'} {!busy && <AnimatedArrowRightIcon size={16} />}
            </button>
          </form>
          <div className="auth-bottom">
            New to RicozContract? <Link href="/register">Create an organization</Link>
          </div>
        </div>
      </main>
    </>
  );
}
