import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, ChartNoAxesCombined, ChevronRight, FileText, LayoutDashboard, Menu, Trophy, UserRound, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Scratchpad } from "@/components/scratchpad";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";

const navigation = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/lessons", label: "Lessons", icon: BookOpen },
  { to: "/practice", label: "Practice", icon: ChartNoAxesCombined },
  { to: "/competitions", label: "Competitions", icon: Trophy },
  { to: "/resources", label: "Resources", icon: FileText },
] as const;
const otherPages: Record<string, string> = { "/auth": "Sign in", "/account": "Account" };

export function LearningShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current = navigation.find((item) => item.to === pathname)?.label ?? otherPages[pathname] ?? "Overview";
  const { user, ready } = useAuth();
  const { displayName } = useProfile();
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);

  // Closing by Escape, the close button or the backdrop hands focus back to the menu button.
  const dismiss = useCallback(() => {
    returnFocus.current = true;
    setMenuOpen(false);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      if (returnFocus.current) openButton.current?.focus();
      returnFocus.current = false;
      return;
    }
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    // The phone menu has no meaning on a wide screen: close it if the window grows.
    const wide = window.matchMedia("(min-width: 761px)");
    const onWide = () => {
      if (wide.matches) setMenuOpen(false);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen, dismiss]);

  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <aside id="site-menu" className={`sidebar ${menuOpen ? "is-open" : ""}`}>
      <div className="sidebar-head">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Competition Calculus home">
          <svg className="brand-symbol" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="var(--primary)" /><path d="M25.5 11.2c-3.4-1.3-5.5.4-5.5 4.3v9c0 3.9-2.1 5.6-5.5 4.3" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.6" strokeLinecap="round" /></svg><span className="brand-name">Competition<br />Calculus</span>
        </Link>
        <Button ref={closeButton} className="menu-close" variant="ghost" size="icon" aria-label="Close navigation" onClick={dismiss}><X /></Button>
      </div>
      <div className="nav-label">Your workspace</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navigation.map(({ to, label, icon: Icon }) => <Button key={to} variant="ghost" asChild><Link to={to} activeOptions={{ exact: true, includeSearch: false }} onClick={() => setMenuOpen(false)}><Icon />{label}</Link></Button>)}
      </nav>
    </aside>
    {menuOpen && <div className="menu-backdrop" aria-hidden="true" onClick={dismiss} />}
    <div className="workspace" inert={menuOpen}>
      <header className="topbar">
        <div className="flex items-center gap-2"><Button ref={openButton} className="mobile-menu" variant="ghost" size="icon" aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(true)}><Menu /></Button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={12} /><strong>{current}</strong></div></div>
        <div className="topbar-end"><span className="workspace-label">Competition Calculus</span>{ready && (user ? <Link className="account-entry" to="/account" aria-label={displayName ? `Account: ${displayName}` : "Account"}><UserRound size={15} /><span>{displayName ?? "Account"}</span></Link> : <Link className="account-entry" to="/auth">Sign in</Link>)}</div>
      </header>
      <div id="main-content" tabIndex={-1}>{children}</div>
    </div>
    <Scratchpad />
  </div>;
}
