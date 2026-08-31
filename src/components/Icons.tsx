interface IconProps {
  className?: string;
}

const base = (className?: string) => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function IconShield({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M12 3l7 2.6v5.1c0 4.6-2.9 8.2-7 10.3-4.1-2.1-7-5.7-7-10.3V5.6L12 3z" />
      <path d="M8.8 12.1l2.2 2.2 4.2-4.6" />
    </svg>
  );
}

export function IconFingerprint({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M7 5.1A8 8 0 0 1 20 12c0 2.4-.3 4.6-.9 6.5" />
      <path d="M4.6 8.6A8 8 0 0 0 4 12c0 3.2.6 5.6-.4 8" />
      <path d="M12 8a4 4 0 0 1 4 4c0 2.6-.4 5-1.2 7.2" />
      <path d="M8 12a4 4 0 0 1 .1-1M8.4 15.5c.2 2-.2 3.6-.9 5" />
      <path d="M12 12c0 2.9-.5 5.5-1.4 7.7" />
    </svg>
  );
}

export function IconLink({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M9.5 14.5l5-5" />
      <path d="M11 6.8l1.7-1.7a3.6 3.6 0 0 1 5.1 5.1L16.1 11.9" />
      <path d="M13 17.2l-1.7 1.7a3.6 3.6 0 0 1-5.1-5.1l1.7-1.7" />
    </svg>
  );
}

export function IconDoc({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M7 3h7l4 4v14H7V3z" />
      <path d="M14 3v4h4" />
      <path d="M9.5 12h6M9.5 15h6M9.5 18h3.5" />
    </svg>
  );
}

export function IconClock({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.5V12l3.2 2" />
    </svg>
  );
}

export function IconStamp({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M9.5 10.5c.8-1.2.3-2.4-.3-3.6-.5-1.1-.9-2.2-.4-3.1.5-1 1.7-1.4 3.2-1.4s2.7.4 3.2 1.4c.5.9.1 2-.4 3.1-.6 1.2-1.1 2.4-.3 3.6" />
      <path d="M5.5 14a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.5h-13V14z" />
      <path d="M4.5 20h15" />
    </svg>
  );
}

export function IconGraph({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <circle cx="12" cy="5.5" r="2.3" />
      <circle cx="5.5" cy="17" r="2.3" />
      <circle cx="18.5" cy="17" r="2.3" />
      <path d="M10.8 7.4L6.6 15M13.2 7.4l4.2 7.6M7.8 17h8.4" />
    </svg>
  );
}

export function IconTeams({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <rect x="3.5" y="5" width="13" height="10.5" rx="1.5" />
      <path d="M6.5 15.5V19a1.5 1.5 0 0 0 2.3 1.3l4-2.3" />
      <circle cx="17.5" cy="9" r="2.6" />
      <path d="M15.9 15.9a4.6 4.6 0 0 1 5.6-.6" />
    </svg>
  );
}

export function IconFlow({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <circle cx="5" cy="6" r="2.1" />
      <circle cx="19" cy="6" r="2.1" />
      <circle cx="12" cy="18" r="2.1" />
      <path d="M7.1 6h9.8M6.1 7.8l4.6 8.4M17.9 7.8l-4.6 8.4" />
    </svg>
  );
}

export function IconList({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M4 9.3h16M9.3 9.3V20" />
      <path d="M12 13h5M12 16.5h3.5" />
    </svg>
  );
}

export function IconAzure({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M4 19.5l5.5-11 3.2 5.8" />
      <path d="M10.8 8.5L14 4l6 15.5h-9.5" />
    </svg>
  );
}

export function IconSharepoint({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <circle cx="12" cy="12" r="8.3" />
      <path d="M14.6 8.7c-.5-.6-1.5-1-2.6-1-1.7 0-3 .9-3 2.2 0 2.9 5.9 1.5 5.9 4.3 0 1.3-1.3 2.2-3 2.2-1.2 0-2.3-.5-2.8-1.2" />
    </svg>
  );
}

export function IconSearch({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15.2 15.2L20 20" />
    </svg>
  );
}

export function IconArrow({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M4 12h15" />
      <path d="M13.5 6.5L19 12l-5.5 5.5" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  );
}

export function IconWarn({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <path d="M12 3.5L22 20H2L12 3.5z" />
      <path d="M12 10v4.5" />
      <circle cx="12" cy="17.2" r="0.4" fill="currentColor" />
    </svg>
  );
}

export function IconQr({ className }: IconProps) {
  return (
    <svg {...base(className)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="0.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="0.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="0.5" />
      <path d="M13.5 13.5h2.8v2.8h-2.8zM17.2 17.2H20V20h-2.8z" />
    </svg>
  );
}
