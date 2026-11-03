import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid-12 min-h-svh content-center gap-y-6">
      <h1 className="col-span-12 font-display text-display leading-none tracking-tighter">404</h1>
      <p className="col-span-12 font-mono text-xs uppercase tracking-widest text-muted">
        This page wandered off. <Link href="/" className="text-accent underline">Go home</Link>
      </p>
    </section>
  );
}
