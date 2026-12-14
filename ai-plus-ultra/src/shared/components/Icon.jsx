const ICON_PATHS = {
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  message: <path d="M20 11.5a7.8 7.8 0 0 1-8 7.5 8.8 8.8 0 0 1-3.8-.8L4 20l1.1-3.4A7.2 7.2 0 0 1 4 12c0-4.2 3.6-7.5 8-7.5s8 3.1 8 7Z" />,
  trash: <path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5" />,
  sun: <><circle cx="12" cy="12" r="3.6" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.7 8.7 0 1 0 20.5 14.2Z" />,
  memory: <><path d="M9 3.8a3 3 0 0 0-5 2.3 3.1 3.1 0 0 0 .3 6.1 3 3 0 0 0 4.7 3.7v-12Z" /><path d="M15 3.8a3 3 0 0 1 5 2.3 3.1 3.1 0 0 1-.3 6.1 3 3 0 0 1-4.7 3.7v-12ZM9 8h-2m2 5H7m8-5h2m-2 5h2M9 18a3 3 0 0 0 6 0" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  arrow: <path d="M12 19V5m-6 6 6-6 6 6" />,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.8 9A7 7 0 0 1 18 6l2 1M4 17l2 1a7 7 0 0 0 12.2-3" /></>,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  edit: <path d="m14 5 5 5M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z" />,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" /></>,
  code: <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14" />,
  pen: <path d="m4 20 4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Zm10.5-13.5 3 3" />,
  check: <path d="m5 12 4 4L19 6" />,
};

export default function Icon({ name, size = 18, strokeWidth = 1.8, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {ICON_PATHS[name] || ICON_PATHS.spark}
    </svg>
  );
}
