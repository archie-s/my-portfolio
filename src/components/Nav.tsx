"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Scramble from "@/components/Scramble";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { site } from "@/data/site";

const sections = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#art", label: "Art" },
];

const socials = [
  { href: site.socials.find((s) => s.label === "GitHub")!.href, label: "GitHub", Icon: GitHubIcon },
  { href: site.socials.find((s) => s.label === "LinkedIn")!.href, label: "LinkedIn", Icon: LinkedInIcon },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    lockScroll();
    firstLink.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      {/* Backdrop behind the nav once scrolled, so page content never collides with it. */}
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-14 border-b border-line bg-bg/80 backdrop-blur-md transition-opacity duration-500 lg:h-[3.75rem] ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      />
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
        <nav className="grid-12 items-center py-4 font-mono text-xs uppercase tracking-widest lg:py-5">
          <Link href="/" onClick={close} className="col-span-6 -my-2 py-2 lg:col-span-3">
            <Scramble text={site.name} />
          </Link>
          <span className="hidden opacity-60 xl:col-span-4 xl:block">
            {site.tagline} — {site.location}
          </span>

          {/* Desktop */}
          <ul className="hidden items-center justify-end gap-6 lg:col-span-9 lg:flex xl:col-span-5">
            {sections.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <Scramble text={l.label} />
                </Link>
              </li>
            ))}
            <li>
              <a href={site.mailto} data-cursor="Email me">
                <Scramble text="Contact" />
              </a>
            </li>
            <li>
              <a href={site.resume.href} download={site.resume.fileName} className="text-accent" aria-label="Download CV">
                <Scramble text="CV" /> ↓
              </a>
            </li>
            <li aria-hidden className="h-3 w-px bg-white/40" />
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} data-cursor={label} className="-m-2 block p-2 transition-opacity hover:opacity-60">
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>

          {/* Phones & tablets */}
          <div className="col-span-6 flex items-center justify-end gap-1 lg:hidden">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex size-10 items-center justify-center">
                <Icon className="size-4" />
              </a>
            ))}
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="ml-1 flex h-10 items-center gap-2 pl-2"
            >
              {open ? "Close" : "Menu"}
              <span aria-hidden className="relative block h-2.5 w-5">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-[var(--gutter)] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(.76,0,.24,1)] lg:hidden ${
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul className="border-t border-line">
          {[...sections.map((s) => ({ ...s, external: false })), { href: site.mailto, label: "Contact", external: true }].map((l, i) => (
            <li key={l.label} className="overflow-hidden border-b border-line">
              {l.external ? (
                <a
                  href={l.href}
                  onClick={close}
                  className={`flex items-baseline justify-between py-4 font-display text-[clamp(2.25rem,11vw,4.5rem)] uppercase leading-none tracking-tight transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-0" : "translate-y-full"}`}
                  style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                >
                  {l.label}
                  <span className="font-mono text-xs tracking-widest text-accent">Email ↗</span>
                </a>
              ) : (
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={l.href}
                  onClick={close}
                  className={`flex items-baseline justify-between py-4 font-display text-[clamp(2.25rem,11vw,4.5rem)] uppercase leading-none tracking-tight transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-0" : "translate-y-full"}`}
                  style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
                >
                  {l.label}
                  <span className="font-mono text-xs tracking-widest text-muted">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto grid gap-3 pt-10 font-mono text-xs uppercase tracking-widest">
          <a
            href={site.resume.href}
            download={site.resume.fileName}
            onClick={close}
            className="flex min-h-12 items-center justify-between rounded-full bg-accent px-5 text-bg"
          >
            Download CV <span>↓</span>
          </a>
          <div className="grid grid-cols-2 gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-line">
                <Icon className="size-4" /> {label}
              </a>
            ))}
          </div>
          <p className="pt-2 text-center normal-case tracking-normal text-muted">{site.email}</p>
        </div>
      </div>
    </>
  );
}
