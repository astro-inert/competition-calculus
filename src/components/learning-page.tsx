import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, ChevronRight, CircleCheck, Clock3, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function pageHead(title: string) {
  const description = `${title} workspace for Competition Calculus learning and competition preparation.`;
  return { meta: [{ title: `${title} · Competition Calculus` }, { name: "description", content: description }, { property: "og:title", content: `${title} · Competition Calculus` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}

function PlaceholderLines() { return <div className="slot-lines" aria-label="Empty content placeholder"><div className="placeholder-line placeholder-medium" /><div className="placeholder-line placeholder-short" /></div>; }
function LessonSlot() { return <div className="lesson-slot"><span className="slot-icon"><BookOpen /></span><PlaceholderLines /><ChevronRight className="slot-arrow" /></div>; }
function Footer() { return <footer className="page-footer"><span>Competition Calculus</span><span>A space for your next challenge.</span></footer>; }

export function LearningPage({ title }: { title: string }) {
  return <main className="page-content"><div className="eyebrow">Your workspace</div><h1 className="page-heading">{title}</h1><p className="page-subtitle">Coming soon</p><div className="empty-page-grid">{Array.from({ length: 6 }, (_, i) => <LessonSlot key={i} />)}</div><Footer /></main>;
}

export function OverviewPage() {
  return <main className="page-content">
    <div className="eyebrow">Your learning space</div><h1 className="page-heading">Overview</h1><p className="page-subtitle">A fresh start. An open possibility.</p>
    <section className="study-banner" aria-label="Competition calculus introduction"><div><div className="eyebrow">Think beyond the formula</div><h2>Competition Calculus</h2><div className="banner-lines"><div className="placeholder-line" /><div className="placeholder-line placeholder-short" /></div></div>
      <svg className="calculus-graphic" viewBox="0 0 280 170" fill="none" aria-hidden="true"><defs><pattern id="graph-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" stroke="currentColor" strokeOpacity=".1" /></pattern></defs><rect width="280" height="170" fill="url(#graph-grid)" /><path d="M15 135H267M65 160V12" stroke="currentColor" strokeOpacity=".3" /><path d="M35 147C70 144 94 56 130 48C166 40 185 129 223 108C244 96 251 58 267 27" stroke="currentColor" strokeWidth="2.5" /><path d="M130 48L130 135M223 108V135" stroke="currentColor" strokeOpacity=".25" strokeDasharray="4 4" /><circle cx="130" cy="48" r="4" fill="currentColor" /><text x="185" y="33" fill="currentColor" fontFamily="Georgia, serif" fontStyle="italic" fontSize="19">f(x)</text><text x="270" y="151" fill="currentColor" fontFamily="Georgia, serif" fontSize="12">x</text></svg>
    </section>
    <section className="stats-grid" aria-label="Learning progress">{[{ label: "Lessons completed", icon: CircleCheck }, { label: "Problems solved", icon: BookOpen }, { label: "Study time", icon: Clock3 }].map(({ label, icon: Icon }) => <div className="stat" key={label}><div className="stat-label"><span>{label}</span><Icon /></div><div className="stat-value">—</div><div className="placeholder-line" /></div>)}</section>
    <div className="learning-grid"><section><div className="section-heading"><h2>Your lessons</h2><Button variant="link" asChild><Link to="/lessons">All lessons <ArrowUpRight /></Link></Button></div>{[0, 1, 2].map((i) => <LessonSlot key={i} />)}</section><section><div className="section-heading"><h2>Upcoming competitions</h2><Button variant="link" size="icon" asChild><Link to="/competitions" aria-label="All competitions"><ArrowUpRight /></Link></Button></div><div className="empty-competition"><span className="slot-icon"><Trophy /></span><p>No competitions yet</p><div className="placeholder-line" /></div></section></div>
    <Footer />
  </main>;
}