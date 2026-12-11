'use client';

function svgProps(size = 18, strokeWidth = 1.9, className = '', extra = {}) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: `rc-icon ${className}`.trim(),
    'aria-hidden': 'true',
    ...extra
  };
}

export function BrandEmblem({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`rc-brand-svg ${className}`.trim()} aria-hidden="true">
      <path d="M12 2.5L20 6.5V12.5C20 17.2 16.6 20.8 12 22C7.4 20.8 4 17.2 4 12.5V6.5L12 2.5Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path className="rc-brand-orbit" d="M8.5 11.5L11 14L15.8 9.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="rc-pulse-dot" cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

/* Circulating needle timer / clock icon */
export function AnimatedClockIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-clock ${className}`)}>
      <circle cx="12" cy="12" r="9.2" className="rc-clock-ring" />
      <path d="M12 4.8v1M12 18.2v1M4.8 12h1M18.2 12h1" strokeOpacity="0.45" strokeWidth="1.5" />
      <line x1="12" y1="12" x2="12" y2="7.5" className="rc-clock-hour" />
      <line x1="12" y1="12" x2="16.2" y2="12" className="rc-clock-needle" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Calendar with circulating clock dial needle */
export function AnimatedCalendarClockIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-calclock ${className}`)}>
      <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
      <path d="M16 2v4M8 2v4M3 10h6.5" />
      <circle cx="16" cy="16" r="5.5" />
      <line x1="16" y1="16" x2="16" y2="12.6" className="rc-calclock-needle" />
      <line x1="16" y1="16" x2="18.3" y2="16" className="rc-calclock-hour" />
      <circle cx="16" cy="16" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Rotating renewal / sync orbit */
export function AnimatedRenewIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-renew ${className}`)}>
      <g className="rc-orbit-spin">
        <path d="M3 12a9 9 0 0 1 15.36-6.36L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-15.36 6.36L3 16" />
        <path d="M3 21v-5h5" />
      </g>
    </svg>
  );
}

export function AnimatedSparklesIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-sparkles ${className}`)}>
      <path className="rc-spark-main" d="M11 3l1.6 4.4L17 9l-4.4 1.6L11 15l-1.6-4.4L5 9l4.4-1.6L11 3z" />
      <path className="rc-spark-sub" d="M18.5 14l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </svg>
  );
}

export function AnimatedFileIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-file ${className}`)}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" className="rc-line-draw rc-d1" />
      <line x1="8" y1="17" x2="13.5" y2="17" className="rc-line-draw rc-d2" />
    </svg>
  );
}

export function AnimatedFilePlusIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-fileplus ${className}`)}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <g className="rc-plus-pop">
        <line x1="12" y1="12" x2="12" y2="18" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </g>
    </svg>
  );
}

export function AnimatedFileCheckIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-filecheck ${className}`)}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M9 15l2 2 4-4" className="rc-check-pulse" />
    </svg>
  );
}

export function AnimatedBriefcaseIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-briefcase ${className}`)}>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" className="rc-float-soft" />
      <rect x="2" y="6" width="20" height="14" rx="2.5" />
      <path d="M2 12h20" strokeOpacity="0.55" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" className="rc-pulse-dot" />
    </svg>
  );
}

export function AnimatedCalendarAlertIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-calalert ${className}`)}>
      <rect x="3" y="4" width="18" height="18" rx="2.5" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <circle cx="12" cy="15.5" r="1.6" fill="currentColor" stroke="none" className="rc-pulse-dot" />
      <circle cx="12" cy="15.5" r="3.4" strokeOpacity="0.45" className="rc-ring-ping" />
    </svg>
  );
}

export function AnimatedPenIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-pen ${className}`)}>
      <path d="M12 20h9" className="rc-line-draw" />
      <path className="rc-pen-sketch" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function AnimatedBranchIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-branch ${className}`)}>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="2.6" className="rc-node-pulse rc-d1" />
      <circle cx="6" cy="18" r="2.6" className="rc-node-pulse rc-d2" />
      <path d="M18 9a9 9 0 0 1-9 9" className="rc-flow-dash" />
    </svg>
  );
}

export function AnimatedChartIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-chart ${className}`)}>
      <path d="M4 19V13" className="rc-bar-rise rc-d1" />
      <path d="M9.3 19V9" className="rc-bar-rise rc-d2" />
      <path d="M14.7 19V11.5" className="rc-bar-rise rc-d3" />
      <path d="M20 19V5.5" className="rc-bar-rise rc-d4" />
      <path d="M3.5 9.5L9.5 5.5L14.5 8L20 3" strokeOpacity="0.55" strokeWidth="1.5" />
    </svg>
  );
}

export function AnimatedShieldIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-shield ${className}`)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" className="rc-check-pulse" />
    </svg>
  );
}

export function AnimatedLockIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-lock ${className}`)}>
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path className="rc-lock-shackle" d="M7.5 11V7a4.5 4.5 0 0 1 9 0v4" />
      <circle cx="12" cy="16" r="1.25" fill="currentColor" stroke="none" className="rc-pulse-dot" />
    </svg>
  );
}

export function AnimatedDashboardIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-dash ${className}`)}>
      <rect x="3" y="3" width="7.5" height="9" rx="2" className="rc-tile rc-d1" />
      <rect x="13.5" y="3" width="7.5" height="5.5" rx="2" className="rc-tile rc-d2" />
      <rect x="13.5" y="11.5" width="7.5" height="9.5" rx="2" className="rc-tile rc-d3" />
      <rect x="3" y="15" width="7.5" height="6" rx="2" className="rc-tile rc-d4" />
    </svg>
  );
}

export function AnimatedClipboardIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-clipboard ${className}`)}>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 14l2 2 4-4" className="rc-check-pulse" />
    </svg>
  );
}

export function AnimatedMessageIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-message ${className}`)}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <circle cx="8.5" cy="10" r="0.9" fill="currentColor" stroke="none" className="rc-typing rc-d1" />
      <circle cx="12" cy="10" r="0.9" fill="currentColor" stroke="none" className="rc-typing rc-d2" />
      <circle cx="15.5" cy="10" r="0.9" fill="currentColor" stroke="none" className="rc-typing rc-d3" />
    </svg>
  );
}

export function AnimatedListChecksIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-list ${className}`)}>
      <path d="M3 7l1.5 1.5L7 6" className="rc-check-pulse" />
      <path d="M3 16l1.5 1.5L7 15" className="rc-check-pulse" />
      <line x1="11" y1="7" x2="20" y2="7" className="rc-line-draw rc-d1" />
      <line x1="11" y1="12" x2="20" y2="12" className="rc-line-draw rc-d2" />
      <line x1="11" y1="17" x2="18" y2="17" className="rc-line-draw rc-d3" />
    </svg>
  );
}

export function AnimatedFolderIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-folder ${className}`)}>
      <path d="M4 20h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
      <path d="M8 13h8" className="rc-line-draw" />
    </svg>
  );
}

export function AnimatedUsersIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-users ${className}`)}>
      <circle cx="9" cy="8" r="3.5" className="rc-float-soft" />
      <path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3A4.5 4.5 0 0 1 15 18.5V20" />
      <circle cx="17" cy="9" r="2.5" strokeOpacity="0.7" />
      <path d="M17.5 14.5A3.5 3.5 0 0 1 21 18v2" strokeOpacity="0.7" />
    </svg>
  );
}

export function AnimatedSettingsIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-gear ${className}`)}>
      <g className="rc-gear-spin">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </g>
    </svg>
  );
}

export function AnimatedBellIcon({ size = 18, strokeWidth = 1.9, ringing = false, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-bell ${ringing ? 'is-ringing' : ''} ${className}`)}>
      <path className="rc-bell-body" d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path className="rc-bell-clapper" d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

export function AnimatedSearchIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-search ${className}`)}>
      <g className="rc-search-glass">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.8-3.8" />
      </g>
    </svg>
  );
}

export function AnimatedSunIcon({ size = 17, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-sun ${className}`)}>
      <circle cx="12" cy="12" r="4" />
      <g className="rc-sun-rays">
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </g>
    </svg>
  );
}

export function AnimatedMoonIcon({ size = 17, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-moon ${className}`)}>
      <path className="rc-moon-rock" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function AnimatedPlusIcon({ size = 17, strokeWidth = 2.1, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-plus ${className}`)}>
      <g className="rc-plus-spin">
        <path d="M12 5v14M5 12h14" />
      </g>
    </svg>
  );
}

export function AnimatedArrowRightIcon({ size = 16, strokeWidth = 2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-arrow-r ${className}`)}>
      <g className="rc-nudge-r">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </g>
    </svg>
  );
}

export function AnimatedArrowLeftIcon({ size = 16, strokeWidth = 2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-arrow-l ${className}`)}>
      <g className="rc-nudge-l">
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </g>
    </svg>
  );
}

export function AnimatedArrowUpRightIcon({ size = 15, strokeWidth = 2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-arrow-ur ${className}`)}>
      <g className="rc-nudge-ur">
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </g>
    </svg>
  );
}

export function AnimatedCheckCircleIcon({ size = 16, strokeWidth = 2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-checkc ${className}`)}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.2 2.3 2.3 4.8-4.8" className="rc-check-pulse" />
    </svg>
  );
}

export function AnimatedBuildingIcon({ size = 21, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-building ${className}`)}>
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4M10 10h4M10 14h4M10 18h4" className="rc-line-draw" />
    </svg>
  );
}

export function AnimatedHelpIcon({ size = 18, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-help ${className}`)}>
      <circle cx="12" cy="12" r="9.5" />
      <path className="rc-float-soft" d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.4-2.5 3.6" />
      <circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none" className="rc-pulse-dot" />
    </svg>
  );
}

export function AnimatedPaletteIcon({ size = 20, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-palette ${className}`)}>
      <path d="M12 2a10 10 0 0 0-1 19.95c1.1.1 1.9-.8 1.9-1.85 0-.5-.2-.95-.5-1.3-.3-.35-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.1A5 5 0 0 0 22 10.5C22 5.8 17.5 2 12 2Z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" className="rc-pulse-dot rc-d1" />
      <circle cx="11" cy="7" r="1" fill="currentColor" stroke="none" className="rc-pulse-dot rc-d2" />
      <circle cx="15.5" cy="8.5" r="1" fill="currentColor" stroke="none" className="rc-pulse-dot rc-d3" />
    </svg>
  );
}

export function AnimatedSendIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-send ${className}`)}>
      <g className="rc-send-glide">
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </g>
    </svg>
  );
}

export function AnimatedUploadIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-upload ${className}`)}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <g className="rc-up-bob">
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </g>
    </svg>
  );
}

export function AnimatedDownloadIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-download ${className}`)}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <g className="rc-down-bob">
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </g>
    </svg>
  );
}

export function AnimatedSlidersIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-sliders ${className}`)}>
      <line x1="4" y1="7" x2="20" y2="7" />
      <circle cx="9" cy="7" r="2" fill="var(--surface)" className="rc-slide-r" />
      <line x1="4" y1="17" x2="20" y2="17" />
      <circle cx="15" cy="17" r="2" fill="var(--surface)" className="rc-slide-l" />
    </svg>
  );
}

export function AnimatedLogoutIcon({ size = 17, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-logout ${className}`)}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <g className="rc-nudge-r">
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </g>
    </svg>
  );
}

export function AnimatedUserPlusIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-userplus ${className}`)}>
      <circle cx="9" cy="7.5" r="3.5" className="rc-float-soft" />
      <path d="M2.5 20v-1.5A4.5 4.5 0 0 1 7 14h4a4.5 4.5 0 0 1 4.5 4.5V20" />
      <g className="rc-plus-pop">
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="16" y1="11" x2="22" y2="11" />
      </g>
    </svg>
  );
}

export function AnimatedMonitorIcon({ size = 19, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-monitor ${className}`)}>
      <rect x="2" y="3" width="20" height="14" rx="2.2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
      <path d="M7 9.5h10M7 12.5h6" className="rc-line-draw" />
    </svg>
  );
}

export function AnimatedSaveIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-save ${className}`)}>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" className="rc-float-soft" />
      <polyline points="7 3 7 8 15 8" />
    </svg>
  );
}

export function AnimatedTrashIcon({ size = 16, strokeWidth = 1.9, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-trash ${className}`)}>
      <g className="rc-trash-lid">
        <path d="M3 6h18" />
        <path d="M8 6V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v2" />
      </g>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <line x1="10" y1="11" x2="10" y2="17" className="rc-line-draw rc-d1" />
      <line x1="14" y1="11" x2="14" y2="17" className="rc-line-draw rc-d2" />
    </svg>
  );
}

export function AnimatedCheckIcon({ size = 15, strokeWidth = 2.2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-check ${className}`)}>
      <polyline points="20 6 9 17 4 12" className="rc-check-pulse" />
    </svg>
  );
}

export function AnimatedXIcon({ size = 15, strokeWidth = 2.1, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-x ${className}`)}>
      <g className="rc-plus-pop">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </g>
    </svg>
  );
}

export function AnimatedChevronDownIcon({ size = 14, strokeWidth = 2, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-chevron ${className}`)}>
      <path d="m6 9 6 6 6-6" className="rc-down-bob" />
    </svg>
  );
}

export function AnimatedMenuIcon({ size = 18, strokeWidth = 2, open = false, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-menu ${className}`)}>
      {open ? (
        <g className="rc-plus-pop">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </g>
      ) : (
        <>
          <line x1="4" y1="6" x2="20" y2="6" className="rc-line-draw rc-d1" />
          <line x1="4" y1="12" x2="20" y2="12" className="rc-line-draw rc-d2" />
          <line x1="4" y1="18" x2="16" y2="18" className="rc-line-draw rc-d3" />
        </>
      )}
    </svg>
  );
}

export function AnimatedPanelToggleIcon({ size = 15, strokeWidth = 1.9, collapsed = false, className = '' }) {
  return (
    <svg {...svgProps(size, strokeWidth, `rc-icon-panel ${className}`)}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <g className={collapsed ? 'rc-nudge-r' : 'rc-nudge-l'}>
        {collapsed ? <path d="m14 9 3 3-3 3" /> : <path d="m16 15-3-3 3-3" />}
      </g>
    </svg>
  );
}
