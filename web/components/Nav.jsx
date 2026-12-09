"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, CalendarDays, BookOpen, PenLine, Settings } from "lucide-react";

const ITEMS = [
  { href: "/", label: "Today", icon: House, match: p => p === "/" || p.startsWith("/mistakes") },
  { href: "/days/", label: "Days", icon: CalendarDays, match: p => p.startsWith("/day") },
  { href: "/guide/", label: "Guide", icon: BookOpen, match: p => p.startsWith("/guide") },
  { href: "/written/", label: "Written", icon: PenLine, match: p => p.startsWith("/written") },
  { href: "/settings/", label: "Settings", icon: Settings, match: p => p.startsWith("/settings") },
];

export default function Nav() {
  const p = usePathname() || "/";
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-brand">
        <span className="brand-mark" aria-hidden="true"><i /><i className="f" /><i /><i className="r" /></span>
        <span><b>Lok Sewa Prep</b><small>Computer Engineer</small></span>
      </div>
      {ITEMS.map(({ href, label, icon: Icon, match }) => (
        <Link key={href} href={href} className={"nav-item" + (match(p) ? " on" : "")} aria-current={match(p) ? "page" : undefined}>
          <Icon size={22} strokeWidth={match(p) ? 2.4 : 1.9} aria-hidden="true" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
