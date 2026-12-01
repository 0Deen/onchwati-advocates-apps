"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Logo from "./Logo";
import Icon from "./Icon";
import { firm, nav, whatsappLink } from "@/lib/data";

const navIcons: Record<string, string> = {
  Home: "home", About: "landmark", "Our Services": "briefcase", "Our Team": "users", Insights: "scale", Contact: "mail",
};
const dockItems = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Services", href: "/services", icon: "briefcase" },
  { label: "Insights", href: "/insights", icon: "scale" },
  { label: "Contact", href: "/contact", icon: "mail" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [open]);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const drawer = open && mounted ? createPortal(
    <div className="mobile-drawer-backdrop" role="presentation" onClick={() => setOpen(false)}>
      <aside className="mobile-drawer" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Site navigation" onClick={e => e.stopPropagation()}>
        <div className="mobile-drawer-head">
          <div className="mobile-drawer-brand"><Logo tone="light" /></div>
          <button type="button" className="drawer-close" onClick={() => setOpen(false)} aria-label="Close navigation"><Icon name="close" className="h-6 w-6" /></button>
          <div className="drawer-orbit orbit-one" /><div className="drawer-orbit orbit-two" />
          <p className="drawer-kicker">Onchwati &amp; Associates · Nairobi</p>
          <h2>Purpose beyond.<br />Justice in every matter.</h2>
          <p className="drawer-subtitle">Navigate the chambers</p>
        </div>
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          <p className="drawer-section-label">Explore</p>
          {nav.map((n, i) => <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`drawer-link ${active(n.href) ? "drawer-link-active" : ""}`} onClick={() => setOpen(false)}>
            <span className="drawer-link-icon"><Icon name={navIcons[n.label] || "chevron"} className="h-5 w-5" /></span>
            <span className="drawer-link-title">{n.label}</span><span className="drawer-number">0{i + 1}</span><Icon name="chevron" className="h-4 w-4 drawer-arrow" />
          </Link>)}
        </nav>
        <div className="mobile-drawer-footer">
          <Link href="/consultation" className="drawer-cta" onClick={() => setOpen(false)}>Request legal assistance <Icon name="chevron" className="h-4 w-4" /></Link>
          <div className="drawer-contact-grid"><a href={firm.phoneHref}><Icon name="phone" className="h-4 w-4" />Call chambers</a><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" className="h-4 w-4" />WhatsApp</a></div>
          <p className="drawer-tagline">Justice · Professionalism · Integrity</p>
        </div>
      </aside>
    </div>, document.body
  ) : null;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-xl">
        <div className="hidden bg-maroon-deep text-[13px] text-white/85 md:block"><div className="mx-auto flex max-w-page items-center justify-between px-6 py-2"><p>{firm.tagline}</p><p className="flex items-center gap-6"><a href={firm.phoneHref} className="hover:text-white">{firm.phone}</a><a href={`mailto:${firm.email}`} className="hover:text-white">{firm.email}</a></p></div></div>
        <div className="mx-auto flex max-w-page items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
          <Link href="/" aria-label={`${firm.name} home`} className="min-w-0 shrink"><Logo /></Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">{nav.map(n => <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`border-b-2 py-1 text-[15px] font-medium transition-colors ${active(n.href) ? "border-maroon text-maroon" : "border-transparent text-ink hover:text-maroon"}`}>{n.label}</Link>)}</nav>
          <div className="hidden lg:block"><Link href="/consultation" className="btn btn-primary">Request Legal Assistance</Link></div>
          <button type="button" className="mobile-menu-toggle relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-full lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(v => !v)}><Icon name={open ? "close" : "menu"} className="h-6 w-6" /></button>
        </div>
      </header>
      {drawer}
      <nav className="mobile-bottom-dock lg:hidden" aria-label="Quick navigation">
        {dockItems.map(item => <Link key={item.href} href={item.href} className={`dock-item ${active(item.href) ? "dock-active" : ""}`} aria-current={active(item.href) ? "page" : undefined}><span className="dock-icon"><Icon name={item.icon} className="h-[19px] w-[19px]" /></span><span>{item.label}</span></Link>)}
        <button type="button" className={`dock-item ${open ? "dock-active" : ""}`} onClick={() => setOpen(v => !v)} aria-expanded={open}><span className="dock-icon"><Icon name={open ? "close" : "menu"} className="h-[19px] w-[19px]" /></span><span>More</span></button>
      </nav>
    </>
  );
}
