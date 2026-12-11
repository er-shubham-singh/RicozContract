'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import WorkspacePageHeader from '../../../components/WorkspacePageHeader';
import {
  AnimatedMonitorIcon,
  AnimatedMoonIcon,
  AnimatedPaletteIcon,
  AnimatedShieldIcon,
  AnimatedSunIcon
} from '../../../components/AnimatedIcons';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const options = [
    { value: 'light', label: 'Light', icon: AnimatedSunIcon, text: 'Bright and clear' },
    { value: 'dark', label: 'Dark', icon: AnimatedMoonIcon, text: 'Low-light workspace' },
    { value: 'system', label: 'System', icon: AnimatedMonitorIcon, text: 'Follow device setting' }
  ];

  return (
    <div className="dx-dashboard">
      <WorkspacePageHeader
        section="Settings"
        title="Settings"
        subtitle="Personalize how RicozContract looks and review workspace security controls."
      />

      <section className="dx-card settings-panel">
        <div className="settings-heading">
          <div className="settings-icon">
            <AnimatedPaletteIcon size={20} />
          </div>
          <div>
            <h2>Appearance</h2>
            <p>Choose a theme for your workspace. Your preference is stored in this browser.</p>
          </div>
        </div>
        <div className="theme-options">
          {options.map(({ value, label, icon: Icon, text }) => (
            <button
              key={value}
              type="button"
              className={`theme-option ${mounted && theme === value ? 'selected' : ''}`}
              onClick={() => setTheme(value)}
            >
              <span className="theme-option-icon">
                <Icon size={20} />
              </span>
              <strong>{label}</strong>
              <small>{text}</small>
              <i>{mounted && theme === value ? 'Selected' : 'Choose'}</i>
            </button>
          ))}
        </div>
      </section>

      <section className="dx-card settings-panel">
        <div className="settings-heading">
          <div className="settings-icon">
            <AnimatedShieldIcon size={20} />
          </div>
          <div>
            <h2>Account security</h2>
            <p>Authentication and role permissions are enforced by the API. Organization administrators manage team access.</p>
          </div>
        </div>
        <div className="notice-line">
          Production reminder: configure HTTPS, a strong JWT secret, backups, and cloud document storage before handling real contracts.
        </div>
      </section>
    </div>
  );
}
