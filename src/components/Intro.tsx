"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, Thermometer, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AmbreMark, Lines, Photo, page } from "./ui";

export function Loader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [temp, setTemp] = useState(16);
  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1700);
      setTemp(16 + Math.round(p * 5));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={reduce ? { opacity: 0 } : { y: "-100%" }}
          transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="w-[min(680px,84vw)]">
            <div className="mb-3 flex justify-between text-[13px] text-mute">
              <span>16°</span>
              <span>18°</span>
              <span>21°</span>
            </div>
            <div className="relative h-16 overflow-hidden rounded-full bg-ink-3 sm:h-20">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "linear-gradient(90deg,#3d5a80,#8fb3d9 35%,#f7b9a6 75%,#f08a6c)" }}
                initial={{ width: "8%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.7, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>
            <p className="mt-6 flex items-center justify-center gap-2.5 text-[24px] tracking-[0.04em] text-paper"><AmbreMark className="h-6 w-6" />ambre</p>
          </div>
          <p className="absolute bottom-8 right-8 text-[36px] font-light text-paper sm:text-[48px]">
            {temp}° <span className="text-mute">warming up</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const links = [
  ["How it works", "#how"],
  ["Home check", "#check"],
  ["Install week", "#week"],
  ["Prices", "#price"],
  ["Aftercare", "#care"],
] as const;

export function Nav({ home = "" }: { home?: string }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 80));
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-[14px] py-3 sm:px-[34px] sm:py-4 lg:px-[50px]">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1660px] lg:w-fit items-stretch gap-1.5 rounded-2xl p-1.5 transition-colors duration-500 ${
          solid ? "bg-ink/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <a href={home || "#top"} className="flex items-center gap-2 rounded-xl bg-paper px-4 text-ink" aria-label="ambre home">
          <AmbreMark className="h-[18px] w-[18px]" door="#edf1f4" />
          <span className="text-[18px] tracking-[0.04em]">ambre</span>
        </a>
        <div className="hidden flex-1 grid-cols-[repeat(5,minmax(0,210px))] gap-1.5 lg:grid">
          {links.map(([t, h]) => (
            <a
              key={h}
              href={home + h}
              className="group flex h-11 items-center justify-between whitespace-nowrap rounded-xl bg-ink-3/80 px-3 text-[15px] xl:px-4 text-paper/85 backdrop-blur-md transition hover:bg-ink-3 hover:text-paper"
            >
              {t}
              <ArrowUpRight className="hidden h-4 w-4 opacity-40 transition group-hover:rotate-45 group-hover:opacity-100 xl:block" aria-hidden />
            </a>
          ))}
        </div>
        <a
          href={home + "#check"}
          className="ml-auto hidden h-11 shrink-0 items-center gap-2 rounded-xl bg-amber lg:ml-0 px-5 text-[15px] text-ink transition hover:bg-amber-2 lg:flex"
        >
          Get your price
        </a>
        <button
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl bg-ink-3 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 rounded-2xl bg-ink-2 p-2 lg:hidden"
          >
            {links.map(([t, h]) => (
              <a key={h} href={home + h} onClick={() => setOpen(false)} className="flex h-14 items-center justify-between rounded-xl px-4 text-[18px]">
                {t}
                <ArrowUpRight className="h-5 w-5 text-mute" aria-hidden />
              </a>
            ))}
            <a href={home + "#check"} onClick={() => setOpen(false)} className="mt-1 flex h-14 items-center justify-center rounded-xl bg-amber text-[18px] text-ink">
              Get your price
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.2, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
      >
        <HeroMedia />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

      <div className="relative mx-auto mt-auto grid w-full max-w-[1760px] grid-cols-1 items-end gap-10 px-5 pb-10 pt-32 sm:px-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 lg:px-14 lg:pb-16">
        <div className="flex flex-col gap-7">
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.3 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-paper/20 bg-ink/30 px-3 py-1.5 text-[14px] text-paper/85 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden /> Up to £9,000 off with the government grant
          </motion.p>
          <h1 className="max-w-[16ch] min-[1500px]:max-w-none text-[clamp(48px,7.2vw,128px)] font-light leading-[0.86] tracking-[-0.04em] [text-shadow:0_2px_18px_rgba(5,12,20,0.55),0_1px_3px_rgba(5,12,20,0.45)]">
            <Lines delay={2.2} lines={["Stay warm,", <span key="w" className="text-amber">for less.</span>]} />
          </h1>
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:gap-12">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 0.8 }}
              className="max-w-[460px] text-[18px] leading-[1.5] text-paper/80"
            >
              See in two minutes what a heat pump would cost you, what grant you get, and what you would save. No sales call.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.75, duration: 0.8 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#check" className="group inline-flex h-14 items-center gap-3 rounded-full bg-paper pl-6 pr-2 text-[17px] text-ink">
                Check your home
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper transition group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </span>
              </a>
              <a href="#week" className="inline-flex h-14 items-center rounded-full border border-paper/25 px-6 text-[17px] text-paper/90 backdrop-blur hover:border-paper/60">
                See install week
              </a>
            </motion.div>
          </div>
        </div>

        <div className="hidden flex-col gap-3 lg:flex">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="flex items-center gap-3 self-end rounded-2xl bg-ink/45 px-4 py-3 backdrop-blur-md"
          >
            <Thermometer className="h-5 w-5 text-amber" aria-hidden />
            <div className="text-[14px] leading-tight">
              <p className="text-paper">21° inside</p>
              <p className="text-mute-2">−2° outside tonight</p>
            </div>
          </motion.div>
          <motion.a
            href={page("ambre-one")}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group grid grid-cols-[minmax(0,1fr)_120px] items-center gap-4 rounded-2xl bg-paper p-3 pl-5 text-ink shadow-2xl"
          >
            <div>
              <p className="text-[12px] uppercase tracking-[0.16em] text-ink/60">Meet Ambre One</p>
              <p className="mt-1.5 text-[18px] leading-snug">The quiet heat pump, sized to your home.</p>
              <p className="mt-2 inline-flex items-center gap-1 text-[14px] text-ink/70 group-hover:text-ink">
                See the unit <ArrowUpRight className="h-4 w-4" aria-hidden />
              </p>
            </div>
            <div className="h-[110px] overflow-hidden rounded-xl">
              <Photo name="unit_stone" alt="" sizes="120px" className="transition duration-700 group-hover:scale-110" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

function HeroMedia() {
  const reduce = useReducedMotion();
  if (reduce) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="img/hero_video-1280.webp" alt="A rainy London street at night, with lit buildings and red buses reflected in the wet road" className="h-full w-full object-cover" />;
  }
  return (
    <video
      className="h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="img/hero_video-1280.webp"
      aria-label="A rainy London street at night, with lit buildings and red buses reflected in the wet road"
    >
      <source src="img/hero.mp4" type="video/mp4" />
    </video>
  );
}
