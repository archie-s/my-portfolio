import Link from "next/link";
import Scramble from "@/components/Scramble";
import { site } from "@/data/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience", desktopOnly: true },
  { href: "/#art", label: "Art", desktopOnly: true },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <nav className="grid-12 py-5 font-mono text-xs uppercase tracking-widest">
        <Link href="/" className="col-span-6 md:col-span-3">
          <Scramble text={site.name} />
        </Link>
        <span className="hidden lg:col-span-4 lg:block opacity-60">{site.tagline} — {site.location}</span>
        <ul className="col-span-6 md:col-span-9 lg:col-span-5 flex justify-end gap-4 md:gap-6">
          {links.map((l) => (
            <li key={l.href} className={l.desktopOnly ? "hidden md:list-item" : undefined}>
              <Link href={l.href}>
                <Scramble text={l.label} />
              </Link>
            </li>
          ))}
          <li>
            <a href={site.resume.href} download={site.resume.fileName} className="text-accent" aria-label="Download CV">
              <Scramble text="CV" /> ↓
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
