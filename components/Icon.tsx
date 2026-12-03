import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  shield: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" />,
  scale: <path d="M12 4v16M6 20h12M4 8h16M7 8l-3 6a3.5 3.5 0 007 0L8 8m9 0l-3 6a3.5 3.5 0 007 0l-3-6" />,
  home: <path d="M4 11l8-7 8 7v9H4v-9zM10 20v-6h4v6" />,
  briefcase: <path d="M4 8h16v11H4V8zM9 8V5h6v3M4 13h16" />,
  users: <path d="M16 20v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1a3.5 3.5 0 00-2.5-3.3M15.5 4.2a3.5 3.5 0 010 6.6" />,
  people: <path d="M5 20v-2a4 4 0 014-4h6a4 4 0 014 4v2M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />,
  landmark: <path d="M3 9l9-5 9 5M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />,
  stamp: <path d="M9 4h6v5l2 3H7l2-3V4zM6 15h12v2H6v-2zM5 20h14" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />,
  mail: <path d="M4 6h16v12H4V6zM4 7l8 6 8-6" />,
  pin: <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10zM12 13a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
  clock: <path d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2" />,
  lock: <path d="M6 11h12v9H6v-9zM8 11V8a4 4 0 118 0v3" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M9 5l7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  whatsapp: <path d="M12 3.5a8.5 8.5 0 00-7.3 12.8L3.5 20.5l4.300-1.100A8.500 8.500 0 1012 3.500zM9.200 8c.2 0 .4 0 .6.4l.6 1.400c.1.3 0 .5-.2.7l-.5.6a6.500 6.500 0 003 2.900l.7-.8c.2-.2.4-.3.7-.2l1.400.7c.3.1.4.3.3.7-.2 1-1 1.500-1.900 1.500-2.700 0-6.200-3.500-6.200-6.200 0-.8.700-1.700 1.500-1.700z" />,
};

export default function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name] ?? paths.check}
    </svg>
  );
}
