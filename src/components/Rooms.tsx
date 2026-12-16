"use client";

import { AnimatePresence, motion, MotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Bath, BedDouble, Gauge, Sofa } from "lucide-react";
import { useRef, useState } from "react";
import { Label, Photo } from "./ui";

const rooms = [
  { name: "Living room", from: 17, to: 21, icon: Sofa, img: "family", alt: "A family relaxing together on a grey sofa", note: "Low, steady heat all day, so the sofa end of the room is as warm as the radiator end." },
  { name: "Bedrooms", from: 15, to: 18, icon: BedDouble, img: "bedroom", alt: "A calm, light bedroom corner with a radiator under the window", note: "Cooler at night, warm by the time the alarm goes. Set once, then forget it." },
  { name: "Hot water", from: 38, to: 50, icon: Bath, img: "cylinder", alt: "A heat pump and insulated hot water cylinders in a plant room", note: "A new insulated cylinder stores hot water, ready for back-to-back showers." },
  { name: "Your controls", from: 0, to: 100, icon: Gauge, img: "thermostat", alt: "A finger pressing a modern wall thermostat", note: "One simple thermostat and an app. We set it up with you on install day." },
];

function RoomBar({ p, n }: { p: MotionValue<number>; n: number }) {
  const w = useTransform(p, (v) => `${Math.max(0, Math.min(1, v * rooms.length - n)) * 100}%`);
  return <motion.span aria-hidden className="absolute left-0 top-[-1px] h-[2px] bg-amber" style={{ width: w }} />;
}

export function Rooms() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.min(rooms.length - 1, Math.floor(v * rooms.length))));
  const warm = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const coldOpacity = useTransform(warm, [0, 1], [0.55, 0]);
  const warmOpacity = useTransform(warm, [0, 1], [0, 0.32]);
  const r = rooms[i];
  const last = i === rooms.length - 1;
  const goTo = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((n + 0.15) / rooms.length), behavior: "smooth" });
  };
  const isPct = r.name === "Your controls";

  return (
    <section id="how" ref={ref} className="relative h-[260vh] border-t border-line">
      <div className="sticky top-0 grid h-[100svh] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-6 lg:grid-rows-1 overflow-hidden px-5 pb-8 pt-24 sm:px-10 lg:grid-cols-[320px_minmax(0,1fr)_300px] lg:gap-10 lg:px-14 lg:pb-12 lg:pt-28">
        <div className="flex flex-col gap-5">
          <Label n="01">How it works</Label>
          <h2 className="text-[clamp(40px,4.4vw,64px)] font-light leading-[0.94] tracking-[-0.04em]">
            Warmth,
            <br />
            <span className="serif text-amber">room by room.</span>
          </h2>
          <ul className="mt-auto hidden flex-col lg:flex" aria-label="Rooms">
            {rooms.map((room, n) => {
              const Icon = room.icon;
              const on = n === i;
              return (
                <li key={room.name}>
                  <button
                    type="button"
                    onClick={() => goTo(n)}
                    aria-current={on ? "step" : undefined}
                    className={`relative flex w-full items-center justify-between border-t py-4 text-left text-[17px] transition-colors duration-500 hover:text-paper ${on ? "border-paper/30 text-paper" : "border-line text-mute"}`}
                  >
                    <RoomBar p={scrollYProgress} n={n} />
                    <span className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${on ? "text-amber" : ""}`} aria-hidden />
                      {room.name}
                    </span>
                    <span>{room.name === "Your controls" ? "App" : `${room.to}°`}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="hidden items-center justify-between text-[14px] text-mute lg:flex">
            <span className="tabular-nums">
              <span className="text-paper">0{i + 1}</span> / 0{rooms.length}
            </span>
            <ScrollHint last={last} onNext={() => goTo(i + 1)} />
          </div>
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <div className="flex gap-1.5" aria-hidden>
              {rooms.map((room, n) => (
                <span key={room.name} className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-amber" : "w-1.5 bg-line"}`} />
              ))}
            </div>
            <ScrollHint last={last} onNext={() => goTo(i + 1)} />
          </div>
        </div>

        <div className="relative min-h-0 overflow-hidden rounded-[28px] bg-ink-2">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={r.img}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Photo name={r.img} alt={r.alt} sizes="(min-width:1024px) 50vw, 100vw" />
            </motion.div>
          </AnimatePresence>
          <motion.div className="pointer-events-none absolute inset-0 bg-[#3a5f8f] mix-blend-color" style={{ opacity: coldOpacity }} />
          <motion.div className="pointer-events-none absolute inset-0 bg-amber mix-blend-soft-light" style={{ opacity: warmOpacity }} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div key={r.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.5 }}>
                <p className="text-[13px] uppercase tracking-[0.18em] text-amber-2">{r.name}</p>
                <p className="mt-2 max-w-[520px] text-[18px] leading-snug sm:text-[20px]">{r.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden flex-col justify-end gap-5 lg:flex">
          <p className="text-[15px] text-mute">{isPct ? "Set-up done for you" : `From ${r.from}° to`}</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[140px] font-light leading-[0.85] tracking-[-0.05em]"
            >
              {isPct ? "1×" : `${r.to}°`}
            </motion.p>
          </AnimatePresence>
          <p className="text-[17px] leading-[1.5] text-mute-2">
            A heat pump runs low and steady, so every room sits at the same comfortable warmth, all day.
          </p>
        </div>
      </div>
    </section>
  );
}

function ScrollHint({ last, onNext }: { last: boolean; onNext: () => void }) {
  return (
    <AnimatePresence mode="wait">
      {!last && (
        <motion.button
          key="hint"
          type="button"
          onClick={onNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2 text-[14px] text-mute-2 hover:text-paper"
        >
          Keep scrolling for the next room
          <motion.span
            className="grid h-7 w-7 place-items-center rounded-full border border-line"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
