'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import { AnimatedRenewIcon } from './AnimatedIcons';

export default function ProtectedLayout({ children }) {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get('/auth/me')
      .then(({ data }) => {
        if (!active) return;
        setUser(data.user);
        const role = data.user.role;
        if (role === 'approver' && pathname === '/dashboard') router.replace('/approvals');
        else if (role === 'employee' && pathname === '/users') router.replace('/dashboard');
        setReady(true);
      })
      .catch(() => {
        if (active) router.replace(`/login?next=${encodeURIComponent(pathname || '/dashboard')}`);
      });
    return () => {
      active = false;
    };
  }, [pathname, router, setUser]);

  if (!ready || !user) {
    return (
      <div className="app-loading">
        <AnimatedRenewIcon size={26} />
        <span>Loading your secure workspace…</span>
      </div>
    );
  }

  return (
    <div className={`app-shell ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        user={user}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />
      <div className="app-main">
        <AppHeader
          user={user}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
