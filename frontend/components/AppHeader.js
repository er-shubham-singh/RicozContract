'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { formatDate } from '../lib/format';
import ThemeToggle from './ThemeToggle';
import {
  AnimatedBellIcon,
  AnimatedCalendarClockIcon,
  AnimatedCheckCircleIcon,
  AnimatedChevronDownIcon,
  AnimatedHelpIcon,
  AnimatedLogoutIcon,
  AnimatedMenuIcon,
  AnimatedPanelToggleIcon,
  AnimatedPlusIcon,
  AnimatedSearchIcon,
  AnimatedSettingsIcon,
  AnimatedShieldIcon,
  AnimatedUsersIcon
} from './AnimatedIcons';

function getInitials(name = 'U') {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return String(name).slice(0, 2).toUpperCase();
}

export default function AppHeader({ user, collapsed = false, onToggleCollapse, onOpenMobileSidebar }) {
  const router = useRouter();
  const pathname = usePathname();
  const { logout } = useAuth();
  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    function onClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    api
      .get('/notifications')
      .then(({ data }) => setNotifications(data.notifications || []))
      .catch(() => {});
  }, [pathname]);

  async function handleLogout() {
    setProfileOpen(false);
    await logout();
    router.replace('/');
  }

  async function toggleNotifications() {
    const next = !notifOpen;
    setNotifOpen(next);
    setProfileOpen(false);
    if (next) {
      setLoadingNotifications(true);
      try {
        const { data } = await api.get('/notifications');
        setNotifications(data.notifications || []);
      } catch (error) {
        toast.error(error.userMessage || 'Could not load notifications.');
      } finally {
        setLoadingNotifications(false);
      }
    }
  }

  async function markRead(notification) {
    try {
      await api.patch(`/notifications/${notification._id}/read`);
      setNotifications((items) =>
        items.map((item) => (item._id === notification._id ? { ...item, readAt: new Date().toISOString() } : item))
      );
    } catch (error) {
      toast.error(error.userMessage || 'Could not update notification.');
    }
  }

  function runSearch(event) {
    if (event.key === 'Enter' && query.trim()) {
      router.push(`/contracts?search=${encodeURIComponent(query.trim())}`);
    }
  }

  const unreadCount = notifications.filter((item) => !item.readAt).length;
  const isAdmin = ['org_admin', 'super_admin'].includes(user.role);

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-sidebar-toggle"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
        >
          <AnimatedMenuIcon size={18} />
        </button>

        <button
          type="button"
          className="icon-button compact desktop-collapse-btn"
          onClick={onToggleCollapse}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <AnimatedPanelToggleIcon size={16} collapsed={collapsed} />
        </button>

        <div className="app-search">
          <AnimatedSearchIcon size={16} />
          <input
            ref={searchRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={runSearch}
            placeholder="Search contracts, parties, workflows…"
            aria-label="Search contracts"
          />
          <kbd className="search-kbd">Ctrl K</kbd>
        </div>
      </div>

      <div className="header-actions">
        <Link href="/contracts/new" className="btn btn-primary header-quick-btn">
          <AnimatedPlusIcon size={15} /> Create Contract
        </Link>

        <Link className="icon-button" href="/features" title="Product guide">
          <AnimatedHelpIcon size={17} />
        </Link>

        <ThemeToggle />

        <div className="notification-wrap" ref={notifRef}>
          <button
            type="button"
            className="icon-button notification-button"
            title="Notifications"
            onClick={toggleNotifications}
            aria-label="Notifications"
          >
            <AnimatedBellIcon size={17} ringing={unreadCount > 0} />
            {unreadCount > 0 && <i />}
          </button>

          {notifOpen && (
            <div className="notification-popover">
              <div className="notification-popover-head">
                <strong>Notifications</strong>
                <span>{unreadCount} unread</span>
              </div>
              {loadingNotifications ? (
                <div className="notification-empty">Loading…</div>
              ) : notifications.length ? (
                notifications.map((item) => (
                  <button
                    type="button"
                    key={item._id}
                    className={`notification-item ${item.readAt ? 'read' : ''}`}
                    onClick={() => {
                      markRead(item);
                      if (item.link) router.push(item.link);
                      setNotifOpen(false);
                    }}
                  >
                    <span className={`notification-type type-${item.type}`} />
                    <span>
                      <b>{item.title}</b>
                      <small>{item.message}</small>
                      <em>{formatDate(item.createdAt)}</em>
                    </span>
                  </button>
                ))
              ) : (
                <div className="notification-empty">You’re all caught up.</div>
              )}
              <Link href="/renewals" className="notification-footer" onClick={() => setNotifOpen(false)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <AnimatedCalendarClockIcon size={14} /> View renewal dates
                </span>
                <AnimatedCheckCircleIcon size={14} />
              </Link>
            </div>
          )}
        </div>

        <div className="profile-menu-wrap" ref={profileRef}>
          <button
            type="button"
            className="profile-chip"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-expanded={profileOpen}
          >
            <div className="profile-avatar">{getInitials(user.name)}</div>
            <span>
              <strong>{user.name}</strong>
              <small style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <AnimatedShieldIcon size={11} />
                {user.role.replaceAll('_', ' ')}
              </small>
            </span>
            <AnimatedChevronDownIcon size={14} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-head">
                <strong>{user.name}</strong>
                <small>{user.organization?.name || user.email}</small>
              </div>
              <Link href="/settings" className="profile-dropdown-item" onClick={() => setProfileOpen(false)}>
                <AnimatedSettingsIcon size={15} /> Preferences & Theme
              </Link>
              {isAdmin && (
                <Link href="/users" className="profile-dropdown-item" onClick={() => setProfileOpen(false)}>
                  <AnimatedUsersIcon size={15} /> Team & Roles
                </Link>
              )}
              <button type="button" className="profile-dropdown-item danger" onClick={handleLogout}>
                <AnimatedLogoutIcon size={15} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
