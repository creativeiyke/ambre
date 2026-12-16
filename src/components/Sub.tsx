"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { Label, Lines, Photo, Reveal, HOME } from "./ui";

export const wrap = "mx-auto w-full max-w-[1760px] px-5 sm:px-10 lg:px-14";

/** Interior page hero: title on the left, a large real photo on the right with a slow parallax. */
export function PageHero({
  n,
  label,
  lines,
  intro,
  photo,
  alt,
  position,
  wide = false,
  children,
}: {
  n: string;
  label: string;
  lines: React.ReactNode[];
  intro: React.ReactNode;
  photo: string;
  alt: string;
  position?: string;
  wide?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-amber/10 blur-[120px]" />
      <div className={`${wrap} relative grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16`}>
        <div className="flex flex-col gap-7">
          <Label n={n}>{label}</Label>
          <h1 className="text-[clamp(48px,6.4vw,112px)] font-light leading-[0.94] tracking-[-0.04em]">
            <Lines lines={lines} />
          </h1>
          <Reveal delay={0.25}>
            <div className="max-w-[560px] text-[19px] leading-[1.5] text-mute-2">{intro}</div>
          </Reveal>
          {children && <Reveal delay={0.35}>{children}</Reveal>}
        </div>
        <Reveal delay={0.1} y={40}>
          <div className={`relative overflow-hidden rounded-[32px] bg-ink-2 ${wide ? "aspect-[4/3.4] lg:aspect-[4/3.3]" : "aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-[5/5.4]"}`}>
            <motion.div className="absolute inset-[-8%_0]" style={{ y }}>
              <Photo name={photo} alt={alt} sizes="(min-width:1024px) 48vw, 100vw" priority style={position ? { objectPosition: position } : undefined} />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Pill({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex h-14 items-center gap-3 rounded-full pl-6 pr-2 text-[17px] transition ${
        light ? "bg-ink text-paper" : "bg-paper text-ink"
      }`}
    >
      {children}
      <span className={`flex h-10 w-10 items-center justify-center rounded-full ${light ? "bg-amber text-ink" : "bg-ink text-paper"}`}>
        <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" aria-hidden />
      </span>
    </a>
  );
}

export function Ghost({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex h-14 items-center rounded-full border border-paper/25 px-6 text-[17px] text-paper/90 transition hover:border-paper/60">
      {children}
    </a>
  );
}

/** Big closing band used at the bottom of every interior page. */
export function CtaBand({ title, accent, text }: { title: string; accent: string; text: string }) {
  return (
    <section className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-[32px] bg-amber px-6 py-16 text-ink sm:px-10 lg:px-14 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-amber-2/70 blur-[90px]" />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-[clamp(44px,6vw,100px)] font-light leading-[0.94] tracking-[-0.04em]">
            <Lines lines={[title, <span key="a" className="serif">{accent}</span>]} />
          </h2>
          <div className="flex max-w-[420px] flex-col items-start gap-6">
            <p className="text-[18px] leading-[1.5] text-ink/75">{text}</p>
            <Pill href={HOME + "#check"} light>
              Check your home
            </Pill>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Accessible accordion. */
export function Faq({ items, light = false }: { items: { q: string; a: React.ReactNode }[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className={`border-t ${light ? "border-ink/15" : "border-line"}`}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className={`border-b ${light ? "border-ink/15" : "border-line"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-[20px] leading-snug sm:text-[22px]"
              >
                {it.q}
                <Plus className={`h-6 w-6 shrink-0 transition duration-300 ${on ? "rotate-45 text-amber" : ""}`} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className={`max-w-[720px] pb-7 text-[17px] leading-[1.55] ${light ? "text-ink/70" : "text-mute-2"}`}>{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function SectionHead({ n, label, title, accent, light = false, stack = false, children }: { n: string; label: string; title: string; accent: string; light?: boolean; stack?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`mb-12 flex flex-col justify-between gap-6 lg:mb-16 ${stack ? "lg:self-start" : "lg:flex-row lg:items-end"}`}>
      <div className="flex flex-col gap-5">
        <Label n={n} light={light}>
          {label}
        </Label>
        <h2 className="text-[clamp(40px,4.6vw,76px)] font-light leading-[0.94] tracking-[-0.04em]">
          <Lines lines={[title, <span key="a" className={`serif ${light ? "text-ink/65" : "text-amber"}`}>{accent}</span>]} />
        </h2>
      </div>
      {children && <div className={`max-w-[440px] text-[17px] leading-[1.5] ${light ? "text-ink/65" : "text-mute-2"}`}>{children}</div>}
    </div>
  );
}
