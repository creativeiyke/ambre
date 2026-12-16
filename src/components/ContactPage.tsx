"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Mail, MessageCircle, Phone, Wrench } from "lucide-react";
import { useState } from "react";
import { Footer } from "./Story";
import { Nav } from "./Intro";
import { Label, Lines, Photo, Reveal } from "./ui";
import { Faq, SectionHead, wrap } from "./Sub";

const topics = ["A new heat pump", "My existing install", "A grant question", "Something else"];
const times = ["Morning", "Afternoon", "Evening"];

type Errors = Partial<Record<"name" | "email" | "postcode" | "message", string>>;

export function ContactPage() {
  const [topic, setTopic] = useState(0);
  const [time, setTime] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const postcode = String(f.get("postcode") || "").trim();
    const message = String(f.get("message") || "").trim();
    const next: Errors = {};
    if (!name) next.name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email address like name@example.com";
    if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(postcode)) next.postcode = "Enter a full UK postcode, like B66 1AA";
    if (message.length < 10) next.message = "Tell us a little more, at least 10 characters";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setSent(name.split(" ")[0]);
  }

  const field = "mt-2 h-14 w-full rounded-2xl border bg-white px-5 text-[17px] text-ink outline-none transition placeholder:text-ink/35 focus:border-ink focus:ring-4 focus:ring-amber/25";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-2 text-[15px] text-[#b4492c]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <>
      <Nav home="index.html" />
      <main>
        {/* Hero with ways to reach us */}
        <section className="relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
          <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-amber/10 blur-[120px]" />
          <div className={`${wrap} relative flex flex-col gap-14`}>
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="flex flex-col gap-7">
                <Label n="—">Contact</Label>
                <h1 className="text-[clamp(48px,6.4vw,112px)] font-light leading-[0.94] tracking-[-0.04em]">
                  <Lines lines={["Talk to", <span key="a" className="serif text-amber">a real person.</span>]} />
                </h1>
              </div>
              <Reveal delay={0.2}>
                <p className="max-w-[460px] text-[19px] leading-[1.5] text-mute-2">
                  No call centre and no hard sell. A heating adviser in Birmingham reads every message and replies the same working day.
                </p>
              </Reveal>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { icon: Phone, k: "Call us", v: "0121 000 0000", d: "Monday to Saturday, 8am to 6pm", href: "tel:01210000000" },
                { icon: Mail, k: "Email", v: "hello@ambre.example", d: "We reply the same working day", href: "mailto:hello@ambre.example" },
                { icon: MessageCircle, k: "Already a customer?", v: "Text your engineer", d: "Their number is in your ambre app", href: "index.html#care" },
              ].map(({ icon: Icon, k, v, d, href }, i) => (
                <Reveal key={k} delay={0.1 + i * 0.07}>
                  <a href={href} className="group flex h-full flex-col gap-10 rounded-[24px] border border-line bg-ink-2 p-6 transition hover:border-amber/60 lg:p-8">
                    <span className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-3 text-amber">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-mute transition group-hover:rotate-45 group-hover:text-amber" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[15px] text-mute">{k}</span>
                      <span className="mt-1 block text-[clamp(22px,2vw,28px)] leading-snug">{v}</span>
                      <span className="mt-2 block text-[15px] text-mute-2">{d}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="bg-paper py-24 text-ink lg:py-32">
          <div className={`${wrap} grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20`}>
            <div className="flex flex-col gap-8">
              <SectionHead n="01" label="Send a message" title="Tell us about" accent="your home." light />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-[4/4.4]">
                <Photo name="adviser" alt="An ambre adviser in a headset, smiling at her desk" className="object-[72%_50%]" sizes="(min-width:1024px) 38vw, 100vw" />
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e3f1e6] text-[#2f7a45]">
                    <Clock className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="text-[15px] leading-[1.4] text-ink/75">
                    <span className="block text-[17px] text-ink">Usually replies within 2 hours</span>
                    During opening hours
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex h-full flex-col items-start justify-center gap-6 rounded-[28px] bg-white p-8 lg:p-12"
                    role="status"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e3f1e6] text-[#2f7a45]">
                      <Check className="h-7 w-7" aria-hidden />
                    </span>
                    <h3 className="text-[clamp(32px,3vw,48px)] font-light leading-[1] tracking-[-0.03em]">Thanks, {sent}.</h3>
                    <p className="max-w-[520px] text-[18px] leading-[1.5] text-ink/70">
                      We would reply the same working day, in the {times[time].toLowerCase()}, about {topics[topic].toLowerCase()}. This is a concept site, so nothing was sent.
                    </p>
                    <button type="button" onClick={() => setSent(null)} className="mt-2 h-12 rounded-full border border-ink/20 px-6 text-[16px] hover:border-ink">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-7 rounded-[28px] bg-white p-6 sm:p-8 lg:p-12">
                    <fieldset>
                      <legend className="text-[17px]">What is it about?</legend>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {topics.map((t, i) => (
                          <label key={t} className={`flex h-14 cursor-pointer items-center gap-3 rounded-2xl border px-4 text-[16px] transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-amber/30 ${i === topic ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"}`}>
                            <input type="radio" name="topic" className="sr-only" checked={i === topic} onChange={() => setTopic(i)} />
                            {i === 1 ? <Wrench className="h-4 w-4 shrink-0" aria-hidden /> : null}
                            {t}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="f-name" className="text-[17px]">Your name</label>
                        <input id="f-name" name="name" autoComplete="name" className={`${field} ${errors.name ? "border-[#b4492c]" : "border-ink/15"}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
                        {err("name")}
                      </div>
                      <div>
                        <label htmlFor="f-email" className="text-[17px]">Email</label>
                        <input id="f-email" name="email" type="email" autoComplete="email" className={`${field} ${errors.email ? "border-[#b4492c]" : "border-ink/15"}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
                        {err("email")}
                      </div>
                      <div>
                        <label htmlFor="f-phone" className="text-[17px]">
                          Phone <span className="text-ink/65">(optional)</span>
                        </label>
                        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={`${field} border-ink/15`} />
                      </div>
                      <div>
                        <label htmlFor="f-postcode" className="text-[17px]">Postcode</label>
                        <input id="f-postcode" name="postcode" autoComplete="postal-code" placeholder="B66 1AA" className={`${field} uppercase ${errors.postcode ? "border-[#b4492c]" : "border-ink/15"}`} aria-invalid={!!errors.postcode} aria-describedby={errors.postcode ? "e-postcode" : undefined} />
                        {err("postcode")}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="f-message" className="text-[17px]">How can we help?</label>
                      <textarea id="f-message" name="message" rows={5} className={`${field} h-auto resize-y py-4 leading-[1.5] ${errors.message ? "border-[#b4492c]" : "border-ink/15"}`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} />
                      {err("message")}
                    </div>

                    <fieldset>
                      <legend className="text-[17px]">Best time to reach you</legend>
                      <div className="mt-3 flex w-full max-w-[400px] rounded-full bg-paper p-1">
                        {times.map((t, i) => (
                          <label key={t} className={`relative flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full px-3 text-[16px] transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-amber/30 ${i === time ? "text-paper" : "text-ink/70"}`}>
                            <input type="radio" name="time" className="sr-only" checked={i === time} onChange={() => setTime(i)} />
                            {i === time && <motion.span layoutId="time" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                            <span className="relative">{t}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="flex flex-col gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[340px] text-[15px] leading-[1.5] text-ink/65">We only use your details to reply. Concept site: nothing is sent or stored.</p>
                      <button type="submit" className="group inline-flex h-14 items-center gap-3 rounded-full bg-amber pl-7 pr-2 text-[17px] text-ink transition hover:bg-amber-2">
                        Send message
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
                          <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" aria-hidden />
                        </span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Visit + FAQ */}
        <section className={`${wrap} grid grid-cols-1 gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20 lg:py-32`}>
          <div className="flex flex-col gap-10">
            <SectionHead n="02" label="Before you ask" stack title="Quick" accent="answers." />
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 text-[17px]">
              <div>
                <dt className="text-[14px] uppercase tracking-[0.14em] text-mute">Opening hours</dt>
                <dd className="mt-2 leading-[1.5]">Mon to Fri, 8am to 6pm<br />Sat, 9am to 1pm</dd>
              </div>
              <div>
                <dt className="text-[14px] uppercase tracking-[0.14em] text-mute">Office</dt>
                <dd className="mt-2 leading-[1.5]">ambre Heat Ltd<br />Birmingham, West Midlands</dd>
              </div>
              <div>
                <dt className="text-[14px] uppercase tracking-[0.14em] text-mute">Heating emergency</dt>
                <dd className="mt-2 leading-[1.5]">Customers: 24/7 line in your app</dd>
              </div>
              <div>
                <dt className="text-[14px] uppercase tracking-[0.14em] text-mute">Areas we cover</dt>
                <dd className="mt-2 leading-[1.5]">England and Wales</dd>
              </div>
            </dl>
          </div>
          <Faq
            items={[
              { q: "Will someone try to sell to me?", a: "No. Advisers are not paid on commission. If a heat pump is not right for your home, we will tell you." },
              { q: "Can I book a survey from here?", a: "Yes. Pick “A new heat pump” and add a day that suits you. Most surveys take about two hours." },
              { q: "My heat pump has a fault. Who do I call?", a: "Text your named engineer from the ambre app first. For anything urgent, the 24/7 line is on the app's home screen." },
              { q: "Do you work outside the West Midlands?", a: "Yes. Our engineers cover England and Wales, the same area as the government grant." },
            ]}
          />
        </section>
      </main>
      <Footer home="index.html" />
    </>
  );
}
