import type { ReactNode } from "react";
import RevealText from "@/components/RevealText";

type Props = {
  index?: string;
  label: string;
  title?: ReactNode;
  aside?: ReactNode;
  id?: string;
};

/** Shared section opener: rule, numbered label + aside, then the title. Lives inside a `grid-12` parent. */
export default function SectionHeader({ index, label, title, aside, id }: Props) {
  return (
    <header className="col-span-12 grid grid-cols-subgrid gap-y-8 border-t border-line pt-5">
      <div className="col-span-12 flex items-center justify-between gap-6 font-mono text-xs uppercase tracking-widest">
        <p>
          {index && <span className="text-accent">{index}</span>}
          {index && <span className="text-muted"> / </span>}
          <span className="text-muted">{label}</span>
        </p>
        {aside}
      </div>
      {title && (
        <RevealText as="h2" className="col-span-12 md:col-span-10 font-display text-title uppercase">
          <span id={id}>{title}</span>
        </RevealText>
      )}
    </header>
  );
}
