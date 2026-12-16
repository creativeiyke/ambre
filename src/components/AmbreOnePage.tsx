"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Droplets, Gauge, Leaf, MapPin, Moon, Ruler, ShieldCheck, Smartphone, Snowflake, Volume2, Wind } from "lucide-react";
import { useRef, useState } from "react";
import { Footer } from "./Story";
import { Nav } from "./Intro";
import { CountUp, Label, Lines, Photo, Reveal } from "./ui";
import { CtaBand, Ghost, PageHero, Pill, SectionHead, wrap } from "./Sub";

const figures = [
  { icon: Volume2, to: 42, suffix: " dB", label: "Sound at one metre, about the level of a quiet library" },
  { icon: Snowflake, to: -20, suffix: "°", label: "Keeps heating your home down to minus 20 outside" },
  { icon: Leaf, to: 35, suffix: "", label: "Heat out for every unit of electricity in", fmt: "3.5×" },
  { icon: ShieldCheck, to: 10, suffix: " yrs", label: "Parts and labour warranty, with yearly service" },
];

const sizes = [
  { kw: 5, home: "Flats and smaller homes", rooms: "1 to 2 bedrooms", note: "Most often paired with a 150 litre cylinder." },
  { kw: 7, home: "The family home", rooms: "3 bedrooms", note: "Our most fitted size. Covers most semis and terraces." },
  { kw: 9, home: "Larger and older homes", rooms: "4 bedrooms or more", note: "For bigger floor areas and solid-wall houses." },
];

const specs = [
  ["Heat output", "5, 7 or 9 kW"],
  ["Sound power", "42 dB(A) at 1 metre, night mode"],
  ["Works down to", "−20°C outside"],
  ["Efficiency (SCOP)", "Up to 3.5"],
  ["Hot water", "Up to 65°C, with a weekly legionella cycle"],
  ["Refrigerant", "R290, a natural refrigerant"],
  ["Size (H × W × D)", "1,010 × 980 × 420 mm"],
  ["Weight", "96 kg (7 kW model)"],
  ["Controls", "Wall thermostat and the ambre app"],
  ["Warranty", "10 years parts and labour"],
];

const finishes = [
  { name: "Timber cladding", hex: "#7a5a3e", img: "unit_sun", alt: "The Ambre One against a timber-clad wall in late afternoon sun" },
  { name: "Red brick", hex: "#9a5a45", img: "unit_brick", alt: "The Ambre One in front of a red brick wall" },
  { name: "Stone panels", hex: "#c7a99a", img: "unit_stone", alt: "The Ambre One beside a wall of pale stone panels" },
];

export function AmbreOnePage() {
  const [finish, setFinish] = useState(0);
  const band = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: band, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.18, 1]);

  return (
    <>
      <Nav home="index.html" />
      <main>
        <PageHero
          n="—"
          label="Ambre One"
          lines={["Ambre One.", <span key="a" className="serif text-amber">Quiet, all winter.</span>]}
          intro="One outdoor unit that heats every room and all your hot water. Sized to your home, fitted in five days, and quiet enough to forget it is there."
          photo="unit_brick"
          alt="The Ambre One heat pump standing in front of a red brick wall"
        >
          <div className="flex flex-wrap gap-3">
            <Pill href="index.html#check">Check your home</Pill>
            <Ghost href="#specs">See the specs</Ghost>
          </div>
        </PageHero>

        {/* Key figures */}
        <section className={`${wrap} pb-24 lg:pb-32`}>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {figures.map(({ icon: Icon, to, suffix, label, fmt }, i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div className="flex h-full flex-col gap-8 rounded-[24px] border border-line bg-ink-2 p-6 lg:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-3 text-amber">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <p className="text-[clamp(40px,4vw,64px)] font-light leading-none tracking-[-0.04em]">
                      {fmt ? fmt : <CountUp to={to} suffix={suffix} format={false} />}
                    </p>
                    <p className="mt-3 text-[16px] leading-[1.45] text-mute-2">{label}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Finishes */}
        <section className="bg-paper py-24 text-ink lg:py-32">
          <div className={wrap}>
            <SectionHead n="01" label="In place" title="Made to sit" accent="beside your home." light>
              A slim, neutral case that looks at home against brick, timber or stone. See it on three real walls.
            </SectionHead>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
              <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] bg-ink/10">
                {finishes.map((f, i) => (
                  <motion.div key={f.name} className="absolute inset-0" initial={false} animate={{ opacity: i === finish ? 1 : 0, scale: i === finish ? 1 : 1.04 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} aria-hidden={i !== finish}>
                    <Photo name={f.img} alt={f.alt} sizes="(min-width:1024px) 60vw, 100vw" />
                  </motion.div>
                ))}
              </div>
              <div className="flex flex-col justify-between gap-8">
                <div role="radiogroup" aria-label="Choose a wall" className="flex flex-col gap-3">
                  {finishes.map((f, i) => (
                    <button
                      key={f.name}
                      type="button"
                      role="radio"
                      aria-checked={i === finish}
                      onClick={() => setFinish(i)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-5 text-left text-[19px] transition ${
                        i === finish ? "border-ink bg-white" : "border-ink/15 hover:border-ink/40"
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="h-8 w-8 rounded-full ring-1 ring-ink/15" style={{ background: f.hex }} aria-hidden />
                        {f.name}
                      </span>
                      <span className={`text-[14px] ${i === finish ? "text-ink" : "text-ink/65"}`}>{i === finish ? "Selected" : "View"}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[16px] leading-[1.5] text-ink/60">A powder-coated steel case with a fine grille, so leaves and snow slide off. We agree the exact spot with you on survey day.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Inside the unit */}
        <section ref={band} className="px-3 py-3 sm:px-4 sm:py-4">
          <div className="relative min-h-[88svh] overflow-hidden rounded-[32px]">
            <motion.div className="absolute inset-0" style={{ scale }}>
              <Photo name="modern_house" alt="A heat pump on a paved base beside a modern white house" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
            <div className="absolute inset-0 bg-ink/45 lg:bg-gradient-to-r lg:from-ink/55 lg:via-transparent lg:to-transparent" />
            <div className="relative flex min-h-[88svh] flex-col justify-end gap-12 p-6 sm:p-10 lg:p-14">
              <div className="flex flex-col gap-5">
                <Label n="02">How it works</Label>
                <h2 className="max-w-[900px] text-[clamp(44px,6vw,100px)] font-light leading-[0.94] tracking-[-0.04em]">
                  <Lines lines={["Warmth from", <span key="a" className="serif text-amber">thin, cold air.</span>]} />
                </h2>
              </div>
              <ol className="grid gap-3 md:grid-cols-3">
                {[
                  { icon: Wind, t: "It draws in outside air", d: "Even at minus 20, outdoor air holds heat. A slow fan pulls it across the coil." },
                  { icon: Gauge, t: "It concentrates the heat", d: "A natural refrigerant soaks up that heat and a compressor raises its temperature." },
                  { icon: Droplets, t: "It warms your water", d: "That heat passes into the water for your radiators and your hot water cylinder." },
                ].map(({ icon: Icon, t, d }, i) => (
                  <Reveal as="li" key={t} delay={i * 0.08} className="flex h-full flex-col gap-5 rounded-[24px] bg-ink/70 p-6 backdrop-blur-md lg:p-8">
                      <span className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-3 text-amber">
                          <Icon className="h-6 w-6" aria-hidden />
                        </span>
                        <span className="text-[14px] text-mute">0{i + 1}</span>
                      </span>
                      <p className="text-[22px] leading-snug">{t}</p>
                      <p className="text-[16px] leading-[1.5] text-mute-2">{d}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Sizes */}
        <section className={`${wrap} py-24 lg:py-32`}>
          <SectionHead n="03" label="Sizes" title="One unit," accent="three sizes.">
            We size it from a room-by-room heat loss survey, not a guess. Too big wastes money. Too small leaves you cold.
          </SectionHead>
          <div className="grid gap-3 md:grid-cols-3">
            {sizes.map((s, i) => (
              <Reveal key={s.kw} delay={i * 0.08}>
                <div className={`flex h-full flex-col justify-between gap-16 rounded-[28px] p-7 lg:p-9 ${i === 1 ? "bg-amber text-ink" : "border border-line bg-ink-2"}`}>
                  <div className="flex items-start justify-between">
                    <p className="text-[clamp(64px,7vw,120px)] font-light leading-[0.85] tracking-[-0.05em]">
                      {s.kw}
                      <span className="text-[0.35em] tracking-normal"> kW</span>
                    </p>
                    {i === 1 && <span className="rounded-full bg-ink px-3 py-1.5 text-[13px] text-paper">Most fitted</span>}
                  </div>
                  <div>
                    <p className="text-[22px]">{s.home}</p>
                    <p className={`mt-1 text-[16px] ${i === 1 ? "text-ink/85" : "text-mute"}`}>{s.rooms}</p>
                    <p className={`mt-5 border-t pt-5 text-[16px] leading-[1.5] ${i === 1 ? "border-ink/20 text-ink/75" : "border-line text-mute-2"}`}>{s.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Specs */}
        <section id="specs" className="scroll-mt-24 border-t border-line">
          <div className={`${wrap} grid grid-cols-1 gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20 lg:py-32`}>
            <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
              <SectionHead n="04" label="Specifications" stack title="The details," accent="in plain words." />
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Moon, t: "Night mode", d: "Runs quieter between 10pm and 7am." },
                  { icon: Smartphone, t: "ambre app", d: "Schedules, holidays and live use." },
                  { icon: Ruler, t: "Compact", d: "Smaller than most wheelie bins." },
                  { icon: MapPin, t: "Placed with you", d: "We agree the spot on survey day." },
                ].map(({ icon: Icon, t, d }) => (
                  <div key={t} className="rounded-[20px] border border-line p-5">
                    <Icon className="h-5 w-5 text-amber" aria-hidden />
                    <p className="mt-4 text-[17px]">{t}</p>
                    <p className="mt-1 text-[15px] leading-[1.45] text-mute">{d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <dl className="border-t border-line">
                {specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-6 border-b border-line py-5 text-[17px] sm:text-[18px]">
                      <dt className="text-mute">{k}</dt>
                      <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[15px] text-mute">Illustrative figures for a concept product.</p>
            </div>
          </div>
        </section>

        <CtaBand title="Will it suit" accent="your home?" text="Three quick questions give you your grant, price and yearly saving. No account and no sales call." />
      </main>
      <Footer home="index.html" />
    </>
  );
}
