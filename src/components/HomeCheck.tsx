"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Droplet,
  Flame,
  Fuel,
  HelpCircle,
  Home,
  MapPin,
  Minus,
  Plus,
  Rows3,
  Warehouse,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Label, LiveNumber, Photo, Reveal } from "./ui";

type HomeType = "Detached" | "Semi-detached" | "Terraced" | "Bungalow" | "Flat";
type Fuel = "Gas" | "Oil" | "LPG" | "Electric" | "Not sure";

const homes: { t: HomeType; icon: typeof Home; base: number }[] = [
  { t: "Detached", icon: Home, base: 14200 },
  { t: "Semi-detached", icon: Building2, base: 12600 },
  { t: "Terraced", icon: Rows3, base: 11900 },
  { t: "Bungalow", icon: Warehouse, base: 12100 },
  { t: "Flat", icon: Building2, base: 10800 },
];
const fuels: { t: Fuel; icon: typeof Flame; save: number }[] = [
  { t: "Gas", icon: Flame, save: 140 },
  { t: "Oil", icon: Droplet, save: 560 },
  { t: "LPG", icon: Fuel, save: 690 },
  { t: "Electric", icon: Zap, save: 980 },
  { t: "Not sure", icon: HelpCircle, save: 260 },
];

const postcodeOk = (p: string) => /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(p.trim());

export function HomeCheck() {
  const [step, setStep] = useState(0);
  const [postcode, setPostcode] = useState("");
  const [touched, setTouched] = useState(false);
  const [home, setHome] = useState<HomeType>("Semi-detached");
  const [beds, setBeds] = useState(3);
  const [fuel, setFuel] = useState<Fuel>("Gas");
  const [booked, setBooked] = useState(false);

  const calc = useMemo(() => {
    const grant = fuel === "Oil" || fuel === "LPG" ? 9000 : 7500;
    const base = homes.find((h) => h.t === home)!.base + (beds - 3) * 650;
    const price = Math.max(900, base - grant);
    const save = Math.round((fuels.find((f) => f.t === fuel)!.save * (0.8 + beds * 0.08)) / 10) * 10;
    return { grant, price, save };
  }, [home, beds, fuel]);

  const pcError = touched && !postcodeOk(postcode);
  const images = ["hero", "modern_house", "unit_sun", "unit_sun"];
  const alts = [
    "A brick house at dusk with lit windows",
    "A modern house with a heat pump unit beside the garage",
    "A heat pump unit standing against a timber-clad wall in low sun",
    "A heat pump unit standing against a timber-clad wall in low sun",
  ];

  const next = () => {
    if (step === 0) {
      setTouched(true);
      if (!postcodeOk(postcode)) return;
    }
    setStep((s) => Math.min(3, s + 1));
  };

  return (
    <section id="check" className="relative bg-paper px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="flex flex-col gap-5">
            <Label n="02" light>
              Home check
            </Label>
            <h2 className="text-[clamp(44px,6vw,96px)] font-light leading-[0.94] tracking-[-0.04em]">
              Build your home.
              <br />
              <span className="serif">See your number.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[380px] text-[18px] leading-[1.5] text-ink/70">
              Three quick questions. Your grant, price and yearly saving update as you answer. No account, no call.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_520px]">
          <div className="relative min-h-[340px] overflow-hidden rounded-[28px] bg-paper-2 lg:min-h-[600px]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={images[step]}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Photo name={images[step]} alt={alts[step]} sizes="(min-width:1024px) 55vw, 100vw" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-6 sm:left-6">
              {[
                postcodeOk(postcode) ? postcode.toUpperCase() : null,
                step >= 1 ? `${home}, ${beds} bed` : null,
                step >= 2 ? `${fuel} heating now` : null,
              ]
                .filter(Boolean)
                .map((chip) => (
                  <motion.span
                    key={chip as string}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 rounded-full bg-paper/90 px-4 py-2 text-[15px] text-ink backdrop-blur"
                  >
                    <Check className="h-4 w-4 text-[#b4492c]" aria-hidden />
                    {chip}
                  </motion.span>
                ))}
            </div>
          </div>

          <div className="flex flex-col rounded-[28px] bg-white p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              {[0, 1, 2].map((n) => (
                <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${step >= n ? "bg-ink" : "bg-ink/10"}`} />
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                {step === 0 && (
                  <div className="flex flex-col gap-5">
                    <p className="text-[15px] text-ink/60">Step 1 of 3</p>
                    <h3 className="text-[30px] leading-tight">Where is your home?</h3>
                    <label className="flex flex-col gap-2 text-[16px]" htmlFor="pc">
                      Postcode
                      <span className="relative">
                        <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" aria-hidden />
                        <input
                          id="pc"
                          value={postcode}
                          onChange={(e) => setPostcode(e.target.value)}
                          onBlur={() => setTouched(true)}
                          onKeyDown={(e) => e.key === "Enter" && next()}
                          placeholder="e.g. B66 1AA"
                          autoComplete="postal-code"
                          aria-invalid={pcError}
                          aria-describedby="pc-help"
                          className={`h-14 w-full rounded-xl border bg-white pl-12 pr-4 text-[20px] uppercase outline-none transition placeholder:normal-case placeholder:text-ink/35 focus:border-ink ${pcError ? "border-[#b3261e]" : "border-ink/20"}`}
                        />
                      </span>
                    </label>
                    <p id="pc-help" className={`text-[15px] ${pcError ? "text-[#b3261e]" : "text-ink/60"}`}>
                      {pcError ? "Enter a full UK postcode, like B66 1AA." : "The grant covers England and Wales. We don't store your postcode."}
                    </p>
                  </div>
                )}
                {step === 1 && (
                  <div className="flex flex-col gap-5">
                    <p className="text-[15px] text-ink/60">Step 2 of 3</p>
                    <h3 className="text-[30px] leading-tight">What type of home?</h3>
                    <div role="radiogroup" aria-label="Type of home" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {homes.map(({ t, icon: Icon }) => (
                        <button
                          key={t}
                          role="radio"
                          aria-checked={home === t}
                          onClick={() => setHome(t)}
                          className={`flex h-[92px] flex-col items-start justify-between rounded-xl border p-3.5 text-left text-[16px] transition ${home === t ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"}`}
                        >
                          <Icon className={`h-5 w-5 ${home === t ? "text-amber" : "text-ink/65"}`} aria-hidden />
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-ink/15 p-2 pl-4">
                      <span className="text-[16px]">Bedrooms</span>
                      <div className="flex items-center gap-2">
                        <button aria-label="Fewer bedrooms" onClick={() => setBeds((b) => Math.max(1, b - 1))} className="flex h-11 w-11 items-center justify-center rounded-lg bg-paper">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-[20px]" aria-live="polite">{beds}</span>
                        <button aria-label="More bedrooms" onClick={() => setBeds((b) => Math.min(6, b + 1))} className="flex h-11 w-11 items-center justify-center rounded-lg bg-paper">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="flex flex-col gap-5">
                    <p className="text-[15px] text-ink/60">Step 3 of 3</p>
                    <h3 className="text-[30px] leading-tight">How is it heated now?</h3>
                    <div role="radiogroup" aria-label="Current heating" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {fuels.map(({ t, icon: Icon }) => (
                        <button
                          key={t}
                          role="radio"
                          aria-checked={fuel === t}
                          onClick={() => setFuel(t)}
                          className={`flex h-[92px] flex-col items-start justify-between rounded-xl border p-3.5 text-left text-[16px] transition ${fuel === t ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"}`}
                        >
                          <Icon className={`h-5 w-5 ${fuel === t ? "text-amber" : "text-ink/65"}`} aria-hidden />
                          {t}
                        </button>
                      ))}
                    </div>
                    <p className="rounded-xl bg-paper px-4 py-3 text-[15px] leading-snug text-ink/75">
                      Oil or LPG? You may get £9,000 instead of £7,500, until March 2027.
                    </p>
                  </div>
                )}
                {step === 3 && (
                  <div className="flex flex-col gap-5">
                    <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e9f3e6] px-3 py-1.5 text-[14px] text-[#2f5d2a]">
                      <Check className="h-4 w-4" aria-hidden /> Likely suitable
                    </p>
                    <h3 className="text-[30px] leading-tight">A heat pump should suit your {home.toLowerCase()} home.</h3>
                    <ol className="flex flex-col gap-3 text-[16px] text-ink/80">
                      {["Free home survey, about 2 hours", "Fixed quote with the grant applied", "Install week, 3 to 5 days"].map((s, n) => (
                        <li key={s} className="flex items-center gap-3">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper text-[14px]">{n + 1}</span>
                          {s}
                        </li>
                      ))}
                    </ol>
                    <AnimatePresence>
                      {booked && (
                        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-paper px-4 py-3 text-[15px] text-ink/75" role="status">
                          This is a concept site by CreativeIyke, so no booking was made.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between">
              {step > 0 ? (
                <button onClick={() => setStep((s) => s - 1)} className="inline-flex h-12 items-center gap-2 rounded-full px-3 text-[16px] text-ink/70 hover:text-ink">
                  <ArrowLeft className="h-4 w-4" aria-hidden /> Back
                </button>
              ) : (
                <span />
              )}
              {step < 3 ? (
                <button onClick={next} className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-[17px] text-paper">
                  {step === 2 ? "See my result" : "Next"}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber text-ink transition group-hover:translate-x-0.5">
                    <ArrowRight className="h-5 w-5" aria-hidden />
                  </span>
                </button>
              ) : (
                <button onClick={() => setBooked(true)} className="inline-flex h-14 items-center gap-3 rounded-full bg-amber px-6 text-[17px] text-ink hover:bg-amber-2">
                  Book a free survey
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-line text-paper sm:grid-cols-3">
          {[
            ["Your grant", calc.grant],
            ["Price after grant", calc.price],
            ["Yearly saving", calc.save],
          ].map(([l, v]) => (
            <div key={l as string} className="bg-ink px-6 py-6 sm:px-8 sm:py-7">
              <p className="text-[14px] text-mute">{l}</p>
              <p className="mt-1 text-[clamp(36px,4vw,56px)] font-light leading-none tracking-[-0.03em]">
                <LiveNumber value={v as number} />
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[14px] text-ink/65">Demo figures for a concept site. Grant values from GOV.UK.</p>
      </div>
    </section>
  );
}
