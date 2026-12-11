'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import {
  AnimatedBranchIcon,
  AnimatedCalendarClockIcon,
  AnimatedChartIcon,
  AnimatedClipboardIcon,
  AnimatedDashboardIcon,
  AnimatedFileIcon,
  AnimatedFolderIcon,
  AnimatedListChecksIcon,
  AnimatedLogoutIcon,
  AnimatedMessageIcon,
  AnimatedPlusIcon,
  AnimatedSettingsIcon,
  AnimatedSparklesIcon,
  AnimatedUsersIcon,
  BrandEmblem
} from './AnimatedIcons';

const groups = [
  {
    title: 'Dashboard',
    items: [
      { label: 'Overview', href: '/dashboard', icon: AnimatedDashboardIcon },
      { label: 'All Contracts', href: '/contracts', icon: AnimatedFileIcon },
      { label: 'Create Contract', href: '/contracts/new', icon: AnimatedPlusIcon },
      { label: 'Approvals', href: '/approvals', icon: AnimatedClipboardIcon, showBadge: true },
      { label: 'Renewals & Alerts', href: '/renewals', icon: AnimatedCalendarClockIcon }
    ]
  },
  {
    title: 'Lifecycle',
    items: [
      { label: 'Workflows', href: '/workflows', icon: AnimatedBranchIcon },
      { label: 'Negotiations', href: '/negotiations', icon: AnimatedMessageIcon },
      { label: 'Obligations', href: '/obligations', icon: AnimatedListChecksIcon },
      { label: 'Documents', href: '/documents', icon: AnimatedFolderIcon },
      { label: 'Reports', href: '/reports', icon: AnimatedChartIcon }
    ]
  },
  {
    title: 'Workspace',
    items: [
      { label: 'Users & Roles', href: '/users', icon: AnimatedUsersIcon, admin: true },
      { label: 'Explore Plans', href: '/pricing', icon: AnimatedSparklesIcon },
      { label: 'Settings', href: '/settings', icon: AnimatedSettingsIcon }
    ]
  }
];

export default function Sidebar({
  user,
  collapsed = false,
  mobileOpen = false,
  onCloseMobile
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    let active = true;
    api
      .get('/dashboard/stats')
      .then(({ data }) => {
        if (active) setPendingCount(Number(data?.stats?.pendingApprovals || 0));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  async function handleLogout() {
    if (onCloseMobile) onCloseMobile();
    await logout();
    router.replace('/');
  }

  const isAdmin = ['org_admin', 'super_admin'].includes(user.role);

  return (
    <>
      <div className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`} onClick={onCloseMobile} aria-hidden="true" />
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-top-row">
          <Link href="/dashboard" className="sidebar-brand" onClick={onCloseMobile}>
            <span className="brand-mark">
              <BrandEmblem size={19} />
            </span>
            <span>
              RicozContract
              <small>BY RICOZ CLM</small>
            </span>
          </Link>
        </div>

        <div className="sidebar-scroll">
          {groups.map((group) => {
            const visibleItems = group.items.filter((item) => !item.admin || isAdmin);
            if (!visibleItems.length) return null;
            return (
              <div className="side-group" key={group.title}>
                <div className="side-label">{group.title}</div>
                <nav className="side-nav" aria-label={group.title}>
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const active =
                      pathname === item.href ||
                      (item.href === '/contracts' && pathname.startsWith('/contracts/') && pathname !== '/contracts/new') ||
                      (item.href !== '/dashboard' && item.href !== '/contracts' && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onCloseMobile}
                        title={collapsed ? item.label : undefined}
                        className={`side-link ${active ? 'active' : ''}`}
                      >
                        <Icon size={17} />
                        <span>{item.label}</span>
                        {item.showBadge && pendingCount > 0 && <b className="side-count">{pendingCount}</b>}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleLogout}
            title={collapsed ? 'Sign out' : undefined}
            aria-label="Sign out"
          >
            <AnimatedLogoutIcon size={17} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
