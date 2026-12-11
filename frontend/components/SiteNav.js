'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { AnimatedArrowUpRightIcon, AnimatedMenuIcon, BrandEmblem } from './AnimatedIcons';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/#solutions', label: 'Solutions' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/#about', label: 'Security' },
  { href: '/contact', label: 'Contact' }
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
          {navLinks.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <ThemeToggle compact />
          <Link className="btn btn-ghost btn-small" href="/login">
            Sign in
          </Link>
          <Link className="btn btn-primary btn-small" href="/register">
            Get Started <AnimatedArrowUpRightIcon size={15} />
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
