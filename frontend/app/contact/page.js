'use client';
import { useState } from 'react';
import SiteNav from '../../components/SiteNav';
import { toast } from 'sonner';
import { AnimatedMessageIcon, AnimatedSendIcon, AnimatedSparklesIcon } from '../../components/AnimatedIcons';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });

  function submit(event) {
    event.preventDefault();
    toast.info('Contact form is a UI starter. Connect it to your CRM or email service before launch.');
  }

  return (
    <>
      <SiteNav />
      <main className="auth-page">
        <div className="auth-card wide">
          <div className="dx-app-icon purple" style={{ width: 46, height: 46, marginBottom: 16 }}>
            <AnimatedMessageIcon size={22} />
          </div>
          <div className="eyebrow">
            <AnimatedSparklesIcon size={12} /> LET’S CONNECT
          </div>
          <h1>Talk with our team</h1>
          <p>Share a little about your contract process and what you want to improve.</p>
          <form onSubmit={submit} className="form-grid">
            <label>
              Full name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Work email
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="full-field">
              Company
              <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </label>
            <label className="full-field">
              What would you like to discuss?
              <textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <div className="full-field">
              <button className="btn btn-primary" type="submit">
                <AnimatedSendIcon size={16} /> Send inquiry
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
