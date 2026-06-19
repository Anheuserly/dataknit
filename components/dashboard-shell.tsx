"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, BarChart3, Bell, Braces, ChevronDown, Command, Database, FolderClosed, Gauge, KeyRound, Menu, Radio, Search, Settings2, Terminal, Users, X, Zap } from "lucide-react";
import { Logo } from "./logo";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: Gauge },
  { href: "/dashboard/database", label: "Database", icon: Database },
  { href: "/dashboard/auth", label: "Authentication", icon: KeyRound },
  { href: "/dashboard/api", label: "API Console", icon: Braces },
  { href: "/dashboard/storage", label: "Storage", icon: FolderClosed },
  { href: "/dashboard/realtime", label: "Realtime", icon: Radio },
  { href: "/dashboard/functions", label: "Functions", icon: Zap },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [environment, setEnvironment] = useState("Production");

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setPalette((v) => !v); }
      if (event.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="dash-root">
      <aside className={`dash-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="dash-brand"><Link href="/"><Logo /></Link><button onClick={() => setMenuOpen(false)}><X /></button></div>
        <button className="project-select"><span className="project-avatar">A</span><span><b>Acme Inc.</b><small>Frontend</small></span><ChevronDown /></button>
        <div className="nav-label">PROJECT</div>
        <nav className="side-nav">
          {navigation.map(({ href, label, icon: Icon }) => <Link href={href} key={href} className={path === href ? "active" : ""} onClick={() => setMenuOpen(false)}><Icon /><span>{label}</span>{label === "Realtime" && <i />}</Link>)}
        </nav>
        <div className="nav-label">MANAGE</div>
        <nav className="side-nav"><Link href="/dashboard/team"><Users /><span>Team</span></Link><Link href="/dashboard/activity"><Activity /><span>Audit logs</span></Link><Link href="/dashboard/settings"><Settings2 /><span>Settings</span></Link></nav>
        <div className="sidebar-bottom"><div className="usage"><span>Usage this month <b>42%</b></span><i><em /></i><small>2.1M of 5M requests</small></div><Link href="/docs"><Terminal /> Documentation <span>↗</span></Link></div>
      </aside>
      <div className="dash-content">
        <header className="dash-topbar">
          <button className="dash-menu" onClick={() => setMenuOpen(true)}><Menu /></button>
          <div className="dash-crumb"><span>Acme Inc.</span><i>/</i><b>Frontend</b></div>
          <button className="command-trigger" onClick={() => setPalette(true)}><Search /><span>Search or jump to...</span><kbd>⌘ K</kbd></button>
          <div className="dash-top-actions"><button className="env-switch" onClick={() => setEnvironment(environment === "Production" ? "Development" : "Production")}><i className={environment === "Production" ? "live" : "dev"} /> {environment}<ChevronDown /></button><button className="icon-button"><Bell /></button><span className="user-avatar">SK</span></div>
        </header>
        <div className="dash-page">{children}</div>
      </div>
      {palette && <div className="palette-backdrop" onMouseDown={() => setPalette(false)}><div className="command-palette" onMouseDown={(e) => e.stopPropagation()}><div className="palette-search"><Search /><input autoFocus placeholder="Search pages, tables, docs, actions..." /><kbd>ESC</kbd></div><span className="palette-label">QUICK NAVIGATION</span>{navigation.slice(0,6).map(({ href,label,icon:Icon }) => <Link href={href} key={href} onClick={() => setPalette(false)}><Icon /><span>{label}<small>Open {label.toLowerCase()} console</small></span><kbd>↵</kbd></Link>)}<div className="palette-footer"><span><Command /> DataKnit command menu</span><span>↑↓ navigate · ↵ select</span></div></div></div>}
    </div>
  );
}
