"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export function Photo({
  name,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
  style,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`img/${name}-1920.webp`}
      srcSet={`img/${name}-960.webp 960w, img/${name}-1920.webp 1920w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
      style={style}
    />
  );
}

export function Label({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] ${light ? "text-ink/70" : "text-mute"}`}>
      <span className={`inline-block h-px w-8 ${light ? "bg-ink/40" : "bg-mute/50"}`} aria-hidden />
      <span>{n}</span>
      <span aria-hidden>/</span>
      <span>{children}</span>
    </p>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </M>
  );
}

export function Lines({ lines, className = "", delay = 0 }: { lines: React.ReactNode[]; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <span ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "110%" }}
            animate={inView || reduce ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.09 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1.4,
  format = true,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  format?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${prefix}${format ? Math.round(v).toLocaleString("en-GB") : Math.round(v)}${suffix}`);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      mv.set(to);
      return;
    }
    const c = animate(mv, to, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView, to, duration, mv, reduce]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

/** Number that animates smoothly whenever `value` changes (used by the live home check bar). */
export function LiveNumber({ value, prefix = "£" }: { value: number; prefix?: string }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${prefix}${Math.round(v).toLocaleString("en-GB")}`);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.8, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [value, mv]);
  return <motion.span aria-live="polite">{text}</motion.span>;
}

export function AmbreMark({ className = "h-5 w-5", door = "#0b1622" }: { className?: string; door?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3.2c-.5 0-1 .2-1.4.5L4.1 12.4c-.7.6-1.1 1.4-1.1 2.3v11.8C3 27.9 4.1 29 5.5 29h21c1.4 0 2.5-1.1 2.5-2.5V14.7c0-.9-.4-1.7-1.1-2.3L17.4 3.7c-.4-.3-.9-.5-1.4-.5Z" fill="#f08a6c" />
      <rect x="12.6" y="18" width="6.8" height="11" rx="3.4" fill={door} />
    </svg>
  );
}

/**
 * Page links. On Vercel (or any Next.js host) pages live at /grants, /contact and so on.
 * For a plain static host that needs file names, build with NEXT_PUBLIC_PAGE_EXT=.html
 */
const EXT = process.env.NEXT_PUBLIC_PAGE_EXT ?? "";
export const HOME = EXT ? "index.html" : "./";
export const page = (name: string) => `${name}${EXT}`;
