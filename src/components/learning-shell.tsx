import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, ChartNoAxesCombined, ChevronRight, FileText, LayoutDashboard, Menu, Trophy, UserRound, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/lessons", label: "Lessons", icon: BookOpen },
  { to: "/practice", label: "Practice", icon: ChartNoAxesCombined },
  { to: "/competitions", label: "Competitions", icon: Trophy },
  { to: "/resources", label: "Resources", icon: FileText },
] as const;

export function LearningShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current = navigation.find((item) => item.to === pathname)?.label ?? "Overview";
  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen ? "is-open" : ""}`}>
      <Link to="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Competition Calculus home">
        <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="var(--primary)" /><path d="M25.5 11.2c-3.4-1.3-5.5.4-5.5 4.3v9c0 3.9-2.1 5.6-5.5 4.3" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.6" strokeLinecap="round" /></svg><span className="brand-name">Competition<br />Calculus</span>
      </Link>
      <div className="nav-label">Your workspace</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ to, label, icon: Icon }) => <Button key={to} variant="ghost" asChild><Link to={to} activeOptions={{ exact: true }} onClick={() => setMenuOpen(false)}><Icon />{label}</Link></Button>)}
      </nav>
      <div className="sidebar-footer"><span className="avatar-placeholder"><UserRound size={16} /></span><div className="w-24"><div className="placeholder-line" /><div className="placeholder-line placeholder-short" /></div></div>
    </aside>
    <div className="workspace">
      <header className="topbar">
        <div className="flex items-center gap-2"><Button className="mobile-menu" variant="ghost" size="icon" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={12} /><strong>{current}</strong></div></div>
        <div className="topbar-end"><span className="workspace-label">Competition Calculus</span><span className="avatar-placeholder" aria-label="Empty profile"><UserRound size={15} /></span></div>
      </header>
      {children}
    </div>
  </div>;
}