'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  CreditCard,
  House,
  LogIn,
  Mail,
  Shapes,
  ShieldCheck,
  X
} from 'lucide-react';
import { AnimatedMenuIcon, BrandEmblem } from './AnimatedIcons';

const navLinks = [
  { href: '/', label: 'Home', icon: House },
  { href: '/features', label: 'Features', icon: Shapes },
  { href: '/solutions', label: 'Solutions', icon: BriefcaseBusiness },
  { href: '/pricing', label: 'Pricing', icon: CreditCard },
  { href: '/security', label: 'Security', icon: ShieldCheck },
  { href: '/contact', label: 'Contact', icon: Mail }
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-nav container">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <BrandEmblem size={21} />
          </span>
          <span className="brand-text">
            <span className="brand-title">
              Ricoz<span className="brand-light">Contract</span>
            </span>
            <small>BY RICOZ CLM</small>
          </span>
        </Link>

        <nav className={`site-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          <div className="mobile-nav-header">
            <Link href="/" className="mobile-nav-brand" onClick={() => setOpen(false)}>
              <span className="brand-mark"><BrandEmblem size={20} /></span>
              <span>
                <strong>Ricoz<span>Contract</span></strong>
                <small>Contract workspace</small>
              </span>
            </Link>
            <button
              type="button"
              className="mobile-sidebar-close"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
            >
              <X size={19} />
            </button>
          </div>
          <p className="mobile-nav-caption">Explore</p>
          <div className="mobile-nav-list">
            {navLinks.map((item) => {
              const isActive = item.href === '/' ? pathname === '/' : pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="mobile-nav-link-icon"><Icon size={18} strokeWidth={1.8} /></span>
                  <span>{item.label}</span>
                  <ChevronRight className="mobile-nav-chevron" size={16} />
                </Link>
              );
            })}
          </div>
          <div className="mobile-sidebar-footer">
            <Link href="/register" className="btn btn-primary btn-full" onClick={() => setOpen(false)}>
              Get Started <ArrowUpRight size={16} />
            </Link>
            <Link href="/login" className="mobile-sidebar-login" onClick={() => setOpen(false)}>
              <LogIn size={16} /> Sign in to your workspace
            </Link>
          </div>
        </nav>

        {open && (
          <div className={`mobile-nav-backdrop ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
        )}

        <div className="nav-actions">
          <ThemeToggle compact />
          <Link className="desktop-sign-in btn btn-ghost btn-small" href="/login">
            Sign in
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <AnimatedMenuIcon size={18} open={open} />
        </button>
      </div>
    </header>
  );
}
