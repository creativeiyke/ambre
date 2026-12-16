"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BellRing, CalendarCheck, Check, MessageCircle, PlayCircle, ShieldCheck, Wrench } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AmbreMark, CountUp, Label, Lines, Photo, Reveal, page } from "./ui";

export function Stats() {
  const items = [
    { n: <CountUp to={9000} prefix="£" />, l: "top grant, for homes on oil or LPG" },
    { n: <CountUp to={2} suffix=" hrs" />, l: "for your free home survey" },
    { n: <CountUp to={5} suffix=" days" />, l: "from first visit to a warm home" },
    { n: <CountUp to={10} suffix=" yrs" />, l: "guarantee on parts and labour" },
  ];
  return (
    <section aria-label="Key numbers" className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
      {items.map((it, n) => (
        <div key={n} className={`px-5 py-10 sm:px-10 lg:px-12 lg:py-14 ${n % 2 === 0 ? "border-r border-line" : ""} ${n < 2 ? "border-b border-line lg:border-b-0" : ""} lg:border-r lg:last:border-r-0`}>
          <p className="text-[clamp(44px,6vw,92px)] font-light leading-none tracking-[-0.04em]">{it.n}</p>
          <p className="mt-3 text-[16px] text-mute-2">{it.l}</p>
        </div>
      ))}
    </section>
  );
}

const days = [
  { d: "01", t: "Outdoor unit fitted", s: "Your old heating stays on all day.", img: "unit_brick", alt: "A new heat pump unit fitted beside a brick house, among garden shrubs" },
  { d: "02", t: "Hot water cylinder in", s: "Dust sheets down. Water off for about four hours.", img: "cylinder", alt: "Insulated hot water cylinders installed in a plant room" },
  { d: "03", t: "Pipework and radiators", s: "Only the radiators the survey said need changing.", img: "engineer", alt: "An engineer with a toolbox working in a bathroom" },
  { d: "04", t: "Switched on and tested", s: "Every room checked against its target temperature.", img: "radiator", alt: "A white radiator under a window in a calm living room" },
  { d: "05", t: "Walkthrough in your kitchen", s: "We set the controls with you and leave nothing unexplained.", img: "thermostat", alt: "A hand adjusting a modern wall thermostat" },
];

export function InstallWeek() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 56));
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0.05, 0.95], ["0%", "100%"]);
  return (
    <section id="week" ref={ref} className="relative lg:h-[360vh]">
      <div className="flex flex-col overflow-hidden py-24 lg:sticky lg:top-0 lg:h-[100svh] lg:justify-center lg:py-0">
        <div className="mb-10 flex flex-col justify-between gap-6 px-5 sm:px-10 lg:flex-row lg:items-end lg:px-14">
          <div className="flex flex-col gap-5">
            <Label n="03">Install week</Label>
            <h2 className="text-[clamp(44px,6vw,96px)] font-light leading-[0.94] tracking-[-0.04em]">
              Five days.
              <br />
              <span className="serif text-amber">Nothing hidden.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[18px] leading-[1.5] text-mute-2">Almost half of people who say no to a heat pump worry about the disruption. So here is all of it, day by day.</p>
        </div>
        <div className="mx-5 mb-8 hidden h-[2px] bg-line sm:mx-10 lg:mx-14 lg:block">
          <motion.div className="h-full bg-amber" style={{ width: bar }} />
        </div>
        <motion.ol ref={track} style={{ x }} className="hidden w-max gap-5 pl-14 pr-14 lg:flex" aria-label="Install days">
          {days.map((d) => (
            <li key={d.d} className="w-[46vw] max-w-[720px] flex-none">
              <div className="h-[46vh] overflow-hidden rounded-[24px]">
                <Photo name={d.img} alt={d.alt} sizes="46vw" className="transition duration-[1.2s] hover:scale-105" />
              </div>
              <div className="mt-5 flex items-baseline gap-6">
                <span className="text-[72px] font-light leading-none tracking-[-0.04em] text-paper/90">{d.d}</span>
                <div>
                  <p className="text-[22px]">{d.t}</p>
                  <p className="mt-1 text-[17px] text-mute-2">{d.s}</p>
                </div>
              </div>
            </li>
          ))}
        </motion.ol>
        <ol className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-10 lg:hidden" aria-label="Install days">
          {days.map((d) => (
            <li key={d.d} className="w-[82vw] max-w-[420px] flex-none snap-start">
              <div className="h-[260px] overflow-hidden rounded-[20px]">
                <Photo name={d.img} alt={d.alt} sizes="82vw" />
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="text-[48px] font-light leading-none">{d.d}</span>
                <div>
                  <p className="text-[19px]">{d.t}</p>
                  <p className="mt-1 text-[16px] text-mute-2">{d.s}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const lines = [
  ["Home survey", "£0"],
  ["Ambre One heat pump, 7kW", "£6,950"],
  ["Insulated cylinder, 200L", "£1,850"],
  ["Pipework, fitting and testing", "£3,800"],
  ["Boiler Upgrade Scheme grant", "−£7,500"],
];
const extras = [
  ["Extra radiator, each, if needed", "£480"],
  ["Pipe upgrade, if needed", "£650"],
];

export function Receipt() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const paper = useRef<HTMLDivElement>(null);
  const printed = useInView(paper, { once: true, margin: "-15% 0px" });
  return (
    <section id="price" className="relative overflow-hidden bg-paper px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_460px_minmax(0,1fr)]">
        <Reveal className="flex flex-col gap-5">
          <Label n="04" light>
            One honest price
          </Label>
          <h2 className="text-[clamp(40px,4vw,64px)] font-light leading-[0.94] tracking-[-0.04em]">
            The receipt,
            <br />
            <span className="serif">before you pay</span>
            <br />a penny.
          </h2>
          <p className="max-w-[380px] text-[18px] leading-[1.5] text-ink/70">The most common complaint about heat pump quotes is a first price that grows. Ours shows the extras up front.</p>
        </Reveal>

        <div className="relative" ref={paper}>
          <div className="absolute -top-3 left-1/2 h-3 w-[110%] -translate-x-1/2 rounded-full bg-ink" aria-hidden />
          <motion.div
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={printed || reduce ? { clipPath: "inset(0 0 0% 0)" } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            className="relative bg-white px-5 pb-10 pt-8 font-mono text-[14px] sm:px-7 sm:text-[15px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.35)]"
            style={{ maskImage: "linear-gradient(#000,#000), radial-gradient(circle at 10px 100%, transparent 8px, #000 8.5px)", WebkitMaskImage: "radial-gradient(circle at 10px calc(100% + 2px), transparent 9px, #000 9.5px)", WebkitMaskSize: "20px 100%", WebkitMaskRepeat: "repeat-x" }}
          >
            <div className="flex items-center justify-between text-[13px] text-ink/65">
              <span className="flex items-center gap-1.5 tracking-[0.04em]"><AmbreMark className="h-4 w-4" door="#ffffff" />ambre</span>
              <span>QUOTE 0001</span>
            </div>
            <p className="mt-2 text-[13px] text-ink/65">Semi-detached · 3 bed · gas boiler</p>
            <div className="my-5 border-t border-dashed border-ink/30" />
            <ul className="flex flex-col gap-3.5">
              {lines.map(([a, b], n) => (
                <motion.li
                  key={a}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={printed || reduce ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.5 + n * 0.22 }}
                  className="flex justify-between gap-4"
                >
                  <span>{a}</span>
                  <span className={`whitespace-nowrap ${b.startsWith("−") ? "text-[#1f7a3a]" : ""}`}>{b}</span>
                </motion.li>
              ))}
              <AnimatePresence>
                {show &&
                  extras.map(([a, b]) => (
                    <motion.li key={a} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between gap-4 text-[#b4492c]">
                      <span>{a}</span>
                      <span>{b}</span>
                    </motion.li>
                  ))}
              </AnimatePresence>
            </ul>
            <div className="my-5 border-t border-dashed border-ink/30" />
            <div className="flex items-baseline justify-between text-[22px]">
              <span>You pay</span>
              <span>£5,100</span>
            </div>
            <p className="mt-2 text-[13px] text-ink/65">Fixed after survey. Demo figures.</p>
          </motion.div>
        </div>

        <Reveal delay={0.2} className="flex flex-col gap-4">
          <div className="rounded-2xl bg-white p-6">
            <p className="flex items-center gap-2 text-[14px] text-ink/60">
              <ShieldCheck className="h-4 w-4 text-[#1f7a3a]" aria-hidden /> Always included
            </p>
            <p className="mt-2 text-[18px] leading-snug">Survey, grant paperwork, unit, cylinder, fitting, testing and the walkthrough.</p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <p className="flex items-center gap-2 text-[14px] text-ink/60">
              <Wrench className="h-4 w-4 text-[#b4492c]" aria-hidden /> Could change after survey
            </p>
            <p className="mt-2 text-[18px] leading-snug">Extra radiators or pipework. Priced here, and you approve any change first.</p>
          </div>
          <button
            role="switch"
            aria-checked={show}
            onClick={() => setShow(!show)}
            className="flex h-14 items-center justify-between rounded-2xl border border-ink/15 px-5 text-[17px] hover:border-ink/40"
          >
            Show what could change
            <span className={`relative h-7 w-12 rounded-full transition ${show ? "bg-ink" : "bg-ink/15"}`}>
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${show ? "left-6" : "left-1"}`} />
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}

const rows = [
  ["A quote that grows after the survey", "Every possible extra, priced up front"],
  ["Weeks of silence before install", "A live tracker from the first call"],
  ["Left to work out the controls", "A walkthrough in your own kitchen"],
  ["“Who do I call?”", "One named person, for ten years"],
];

export function OldWay() {
  const reduce = useReducedMotion();
  return (
    <section className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative min-h-[420px] overflow-hidden lg:min-h-0">
        <Photo name="chimney" alt="Smoke rising from a chimney over a misty valley at sunrise" sizes="(min-width:1024px) 42vw, 100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink" />
        <motion.div
          initial={reduce ? false : { scale: 1.6, rotate: -30, opacity: 0 }}
          whileInView={{ scale: 1, rotate: -12, opacity: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 }}
          className="absolute bottom-8 left-8 flex h-40 w-40 items-center justify-center rounded-full border-2 border-amber text-amber"
        >
          <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full animate-[spin_24s_linear_infinite]" aria-hidden>
            <defs>
              <path id="c" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
            </defs>
            <text fill="currentColor" fontSize="12.5" letterSpacing="3.2">
              <textPath href="#c">MCS CERTIFIED INSTALLER · ENGLAND AND WALES ·</textPath>
            </text>
          </svg>
          <BadgeCheck className="h-10 w-10" aria-hidden />
          <span className="sr-only">MCS certified installer</span>
        </motion.div>
      </div>
      <div className="px-5 py-20 sm:px-10 lg:px-14 lg:py-32">
        <Label n="05">The difference</Label>
        <h2 className="mt-5 text-[clamp(44px,6vw,96px)] font-light leading-[0.94] tracking-[-0.04em]">
          <Lines lines={["The old way", <span key="o" className="serif text-amber">is over.</span>]} />
        </h2>
        <p className="mt-6 max-w-[520px] text-[18px] leading-[1.5] text-mute-2">
          MCS is the UK quality mark for heat pump installers, and you need one for the grant. Most homeowners have never heard of it. Three in four feel reassured once it is explained.
        </p>
        <ul className="mt-12 border-b border-line">
          {rows.map(([a, b], n) => (
            <li key={a} className="grid grid-cols-1 gap-2 border-t border-line py-6 sm:grid-cols-2 sm:gap-8">
              <span className="relative w-fit text-[clamp(20px,1.8vw,26px)] text-mute">
                {a}
                <motion.span
                  aria-hidden
                  className="absolute left-0 top-1/2 h-[1.5px] w-full origin-left bg-mute"
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2 + n * 0.15 }}
                />
              </span>
              <motion.span
                initial={reduce ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 + n * 0.15 }}
                className="flex items-center gap-3 text-[clamp(20px,1.8vw,26px)]"
              >
                <Check className="h-5 w-5 flex-none text-amber" aria-hidden />
                {b}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Aftercare() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const y = useTransform(scrollYProgress, [0, 1], [220, 0]);
  const reduce = useReducedMotion();
  const msgs = [
    { me: false, t: "Hi, I'm Daniel, your Ambre engineer. I'll be with you Monday at 8." },
    { me: true, t: "Perfect. Do I need to move anything?" },
    { me: false, t: "Just clear a space by the boiler cupboard. We bring the dust sheets." },
  ];
  return (
    <section id="care" ref={ref} className="relative overflow-hidden bg-ink-2 px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)]">
        <Reveal className="flex flex-col gap-5">
          <Label n="06">Aftercare</Label>
          <h2 className="text-[clamp(44px,5.4vw,88px)] font-light leading-[0.94] tracking-[-0.04em]">
            Someone
            <br />
            you can <span className="serif text-amber">text.</span>
          </h2>
          <p className="max-w-[400px] text-[18px] leading-[1.5] text-mute-2">The top complaints after an install are losing contact and not knowing how to run it. So you get a person, not a ticket number.</p>
        </Reveal>

        <motion.div style={reduce ? {} : { y }} className="mx-auto w-[min(360px,86vw)]">
          <div className="rounded-[52px] border border-white/10 bg-[#0a0a09] p-3 shadow-[0_60px_120px_-40px_rgba(255,159,74,.35)]">
            <div className="overflow-hidden rounded-[42px] bg-ink">
              <div className="flex items-center justify-between px-6 pt-4 text-[13px] text-mute">
                <span>9:41</span>
                <span className="h-6 w-24 rounded-full bg-black" aria-hidden />
                <span>5G</span>
              </div>
              <div className="flex items-center gap-3 border-b border-line px-5 pb-4 pt-5">
                <div className="h-11 w-11 overflow-hidden rounded-full">
                  <Photo name="contact" alt="Daniel, a heating engineer in blue workwear" sizes="44px" className="object-[50%_20%]" />
                </div>
                <div>
                  <p className="text-[16px]">Daniel</p>
                  <p className="text-[13px] text-[#7fcf8a]">Your engineer · online</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 px-4 pt-4">
                <div className="rounded-2xl bg-ink-3 p-4">
                  <p className="text-[13px] text-mute">Your install</p>
                  {[
                    ["Survey", true],
                    ["Grant approved", true],
                    ["Install week", false],
                  ].map(([s, done]) => (
                    <div key={s as string} className="mt-2.5 flex items-center justify-between text-[15px]">
                      <span className={done ? "" : "text-mute-2"}>{s}</span>
                      {done ? <Check className="h-4 w-4 text-amber" aria-label="done" /> : <span className="text-[13px] text-amber-2">Mon 12 Jan</span>}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex min-h-[300px] flex-col gap-2.5 px-4 pb-6 pt-4">
                {msgs.map((m, n) => (
                  <motion.p
                    key={n}
                    initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + n * 0.7, duration: 0.4 }}
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-[15px] leading-snug ${m.me ? "self-end rounded-br-md bg-paper text-ink" : "self-start rounded-bl-md bg-ink-3"}`}
                  >
                    {m.t}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col gap-3">
          {[
            [CalendarCheck, "Live job tracker", "See every step, from survey to switch-on."],
            [MessageCircle, "A named contact", "Message the same person, not a call centre."],
            [PlayCircle, "Two-minute guides", "Short videos on running your heat pump well."],
            [BellRing, "Service reminders", "We book your yearly check before you have to ask."],
          ].map(([Icon, t, s], n) => {
            const I = Icon as typeof Check;
            return (
              <Reveal key={t as string} delay={n * 0.08}>
                <div className="flex gap-4 rounded-2xl border border-line p-5">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-ink-3 text-amber">
                    <I className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-[18px]">{t as string}</p>
                    <p className="mt-1 text-[16px] text-mute-2">{s as string}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const quotes = [
  { q: "We knew what every day would look like before it started. No surprises, and the house has never been this warm.", n: "Priya and Tom", p: "Solihull", img: "greensofa", alt: "A smiling family sitting together on a green sofa" },
  { q: "The price on the first page was the price we paid. I didn't think that happened any more.", n: "Margaret", p: "Shropshire", img: "mum_child", alt: "A mother and her young son laughing on a sofa" },
];

export function Testimonial() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  return (
    <section className="border-t border-line px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-10 lg:grid-cols-[460px_minmax(0,1fr)] lg:gap-20">
        <div className="relative h-[420px] overflow-hidden rounded-[28px] lg:h-[560px]">
          <AnimatePresence mode="popLayout">
            <motion.div key={q.img} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
              <Photo name={q.img} alt={q.alt} sizes="460px" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div>
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5 }}>
              <p className="text-[clamp(28px,3.2vw,50px)] font-light leading-[1.15] tracking-[-0.02em]">
                <span className="serif text-amber">“</span>
                {q.q}
                <span className="serif text-amber">”</span>
              </p>
              <footer className="mt-8 text-[17px] text-mute-2">
                {q.n}, {q.p} <span className="text-mute">· fictional customer</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="mt-10 flex gap-3">
            <button aria-label="Previous story" onClick={() => setI((i + quotes.length - 1) % quotes.length)} className="flex h-14 w-14 items-center justify-center rounded-full border border-line hover:border-mute">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button aria-label="Next story" onClick={() => setI((i + 1) % quotes.length)} className="flex h-14 w-14 items-center justify-center rounded-full border border-line hover:border-mute">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div className="absolute inset-[-12%_0]" style={{ y }}>
        <Photo name="farmhouse" alt="A farmhouse at blue hour with warm light in its windows" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/55" />
      <div className="relative flex min-h-[88svh] flex-col justify-between gap-16 px-5 py-24 sm:px-10 lg:px-14 lg:py-28">
        <h2 className="text-[clamp(64px,12vw,220px)] font-light leading-[0.94] tracking-[-0.04em]">
          <Lines lines={["Two minutes", <span key="k" className="serif text-amber">to know.</span>]} />
        </h2>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <a href="#check" className="group flex h-44 w-44 flex-col items-center justify-center rounded-full bg-amber text-center text-[20px] leading-tight text-ink transition hover:scale-105 sm:h-52 sm:w-52">
            Check
            <br />
            your home
            <ArrowUpRight className="mt-2 h-6 w-6 transition group-hover:rotate-45" aria-hidden />
          </a>
          <p className="max-w-[360px] text-[17px] leading-[1.5] text-paper/80">Prefer to talk it through? Call 0121 000 0000, Monday to Saturday, 8am to 6pm.</p>
        </div>
      </div>
    </section>
  );
}

const footerLinks: Record<string, string> = {
  "Ambre One": page("ambre-one"),
  "How it works": "#how",
  Grants: page("grants"),
  "Home check": "#check",
  "Install week": "#week",
  Prices: "#price",
  Aftercare: "#care",
  Contact: page("contact"),
  Accessibility: page("accessibility"),
};

export function Footer({ home = "" }: { home?: string }) {
  return (
    <footer className="overflow-hidden bg-paper px-5 pt-16 text-ink sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-12">
        <div className="grid grid-cols-2 gap-8 text-[16px] sm:grid-cols-4">
          {[
            ["Heat pumps", ["Ambre One", "How it works", "Grants"]],
            ["Your install", ["Home check", "Install week", "Prices"]],
            ["Help", ["Aftercare", "Contact", "Accessibility"]],
          ].map(([h, ls]) => (
            <div key={h as string}>
              <p className="text-[13px] uppercase tracking-[0.16em] text-ink/65">{h as string}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {(ls as string[]).map((l) => (
                  <li key={l}>
                    <a href={footerLinks[l].startsWith("#") ? home + footerLinks[l] : footerLinks[l]} className="hover:underline">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[13px] uppercase tracking-[0.16em] text-ink/65">About this site</p>
            <p className="mt-4 leading-[1.5] text-ink/75">
              Ambre is a fictional brand. Concept project designed and built by{" "}
              <a href="https://creativeiyke.com" className="underline">
                CreativeIyke
              </a>
              . Photos from Unsplash.
            </p>
          </div>
        </div>
        <p className="select-none border-t border-ink/15 pt-6 text-center text-[clamp(96px,26vw,420px)] font-light leading-[0.9] -mb-[0.12em] tracking-[-0.06em] text-ink" aria-hidden>
          ambre
        </p>
      </div>
    </footer>
  );
}
