"use client";

import { BadgeCheck, CalendarClock, Check, FileCheck2, Flame, Home, MapPin, PoundSterling, X } from "lucide-react";
import { useState } from "react";
import { Footer } from "./Story";
import { Nav } from "./Intro";
import { Label, LiveNumber, Reveal } from "./ui";
import { CtaBand, Faq, Ghost, PageHero, Pill, SectionHead, wrap } from "./Sub";

const rules = [
  { icon: MapPin, t: "Your home is in England or Wales", d: "Scotland and Northern Ireland have their own schemes." },
  { icon: Home, t: "You own it", d: "Homeowners, landlords and self-builders can apply. Tenants need their landlord to apply." },
  { icon: Flame, t: "You are replacing gas, oil or LPG", d: "The grant is for swapping fossil fuel heating for a heat pump." },
  { icon: BadgeCheck, t: "An MCS certified installer fits it", d: "That is us. We make the application for you." },
  { icon: CalendarClock, t: "It is fitted within 120 days", d: "Once we apply, the heat pump must be commissioned inside 120 days." },
];

const steps = [
  { icon: FileCheck2, t: "We check you qualify", d: "On survey day we confirm the rules above and check your home's energy certificate." },
  { icon: BadgeCheck, t: "We apply for you", d: "As your MCS installer, we send the application to Ofgem. You confirm it by email." },
  { icon: PoundSterling, t: "It comes off your quote", d: "The grant is paid to us, never to you, so your quote is already the lower price." },
];

const fuels = [
  { k: "Gas", grant: 7500 },
  { k: "Oil", grant: 9000 },
  { k: "LPG", grant: 9000 },
  { k: "Electric", grant: 0 },
];

export function GrantsPage() {
  const [fuel, setFuel] = useState(0);
  const g = fuels[fuel].grant;
  const price = 12600;
  return (
    <>
      <Nav home="index.html" />
      <main>
        <PageHero
          n="—"
          label="Grants"
          lines={["Up to £9,000", <span key="a" className="serif text-amber">off your heat pump.</span>]}
          intro="The government's Boiler Upgrade Scheme takes thousands off the price of a heat pump. We check you qualify, apply for you, and take it off your quote."
          photo="couple"
          alt="A smiling retired couple sitting close together on the sofa at home"
          position="40% 40%"
          wide
        >
          <div className="flex flex-wrap gap-3">
            <Pill href="index.html#check">See your grant</Pill>
            <Ghost href="#rules">Who can get it</Ghost>
          </div>
        </PageHero>

        {/* Two grant levels */}
        <section className={`${wrap} pb-24 lg:pb-32`}>
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
            <Reveal>
              <div className="flex h-full flex-col justify-between gap-14 rounded-[28px] border border-line bg-ink-2 p-7 lg:p-9">
                <Label n="A">Standard grant</Label>
                <div>
                  <p className="text-[clamp(64px,7vw,120px)] font-light leading-[0.85] tracking-[-0.05em]">£7,500</p>
                  <p className="mt-4 text-[17px] leading-[1.5] text-mute-2">Off an air source heat pump, for most homes switching from a gas boiler.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between gap-14 rounded-[28px] bg-amber p-7 text-ink lg:p-9">
                <p className="flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-ink">
                  <span className="inline-block h-px w-8 bg-ink/50" aria-hidden />
                  <span>B</span>
                  <span aria-hidden>/</span>
                  <span>Off the gas grid</span>
                </p>
                <div>
                  <p className="text-[clamp(64px,7vw,120px)] font-light leading-[0.85] tracking-[-0.05em]">£9,000</p>
                  <p className="mt-4 text-[17px] leading-[1.5] text-ink/75">For homes off the gas grid, such as those heated by oil. Available until 31 March 2027.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="flex h-full flex-col gap-6 rounded-[28px] bg-paper p-7 text-ink lg:p-9">
                <p className="text-[13px] uppercase tracking-[0.16em] text-ink/65">Try it</p>
                <p className="text-[22px] leading-snug">What do you heat your home with today?</p>
                <div role="radiogroup" aria-label="Current heating" className="grid grid-cols-2 gap-2">
                  {fuels.map((f, i) => (
                    <button
                      key={f.k}
                      type="button"
                      role="radio"
                      aria-checked={i === fuel}
                      onClick={() => setFuel(i)}
                      className={`h-12 rounded-xl border text-[16px] transition ${i === fuel ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"}`}
                    >
                      {f.k}
                    </button>
                  ))}
                </div>
                <div className="mt-auto border-t border-ink/15 pt-5">
                  {g > 0 ? (
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[14px] text-ink/65">Your likely grant</p>
                        <p className="text-[40px] font-light leading-none tracking-[-0.03em]">
                          <LiveNumber value={g} />
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[14px] text-ink/65">7 kW install after grant</p>
                        <p className="text-[22px]">
                          <LiveNumber value={price - g} />
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[16px] leading-[1.5] text-ink/70">Electric heating is not a fossil fuel, so the Boiler Upgrade Scheme does not cover it. A heat pump can still cut your bills. Talk to us.</p>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Eligibility */}
        <section id="rules" className="scroll-mt-24 bg-paper py-24 text-ink lg:py-32">
          <div className={wrap}>
            <SectionHead n="01" label="Who can get it" title="Five things," accent="that is all." light>
              If all five are true, you can almost certainly get the grant. Insulation funding you have had before does not count against you.
            </SectionHead>
            <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              {rules.map(({ icon: Icon, t, d }, i) => (
                <Reveal as="li" key={t} delay={i * 0.06} className="flex h-full flex-col gap-10 rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(11,22,34,.35)]">
                    <span className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-[#b4492c]">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e3f1e6] text-[#2f7a45]">
                        <Check className="h-4 w-4" aria-hidden />
                      </span>
                    </span>
                    <div>
                      <p className="text-[19px] leading-snug">{t}</p>
                      <p className="mt-2 text-[15px] leading-[1.5] text-ink/60">{d}</p>
                    </div>
                </Reveal>
              ))}
            </ol>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ink/15 p-5 text-[16px] leading-[1.5] text-ink/70">
              <X className="mt-0.5 h-5 w-5 shrink-0 text-ink/65" aria-hidden />
              <p>New-build homes bought from a developer are not covered by this scheme. Self-builds are.</p>
            </div>
          </div>
        </section>

        {/* How we handle it */}
        <section className={`${wrap} py-24 lg:py-32`}>
          <SectionHead n="02" label="How it works" title="You never touch" accent="the paperwork.">
            Most people never see a form. You get one email from Ofgem asking you to confirm, and that is it.
          </SectionHead>
          <div className="relative">
          <span aria-hidden className="absolute left-0 right-0 top-[36px] hidden h-px bg-gradient-to-r from-amber via-amber/40 to-transparent md:block" />
          <ol className="relative grid gap-3 md:grid-cols-3">
            {steps.map(({ icon: Icon, t, d }, i) => (
              <Reveal as="li" key={t} delay={i * 0.1} className="relative flex h-full flex-col gap-8 rounded-[24px] p-1">
                  <span className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border border-line bg-ink text-amber">
                    <Icon className="h-7 w-7" aria-hidden />
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-amber text-[13px] text-ink">{i + 1}</span>
                  </span>
                  <div>
                    <p className="text-[24px] leading-snug">{t}</p>
                    <p className="mt-3 max-w-[380px] text-[17px] leading-[1.5] text-mute-2">{d}</p>
                  </div>
              </Reveal>
            ))}
          </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line">
          <div className={`${wrap} grid grid-cols-1 gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20 lg:py-32`}>
            <div className="flex flex-col gap-6">
              <SectionHead n="03" label="Questions" stack title="Good questions," accent="straight answers." />
              <p className="max-w-[420px] text-[15px] leading-[1.5] text-mute">
                Grant details from GOV.UK and Ofgem, checked December 2026. Rules can change, so we confirm everything on survey day.
              </p>
            </div>
            <Faq
              items={[
                { q: "Do I ever have to pay the grant back?", a: "No. It is a grant, not a loan. As long as the install meets the scheme rules, there is nothing to repay." },
                { q: "I have had free insulation before. Can I still apply?", a: "Yes. Earlier funding to make your home more energy efficient, such as loft or wall insulation, does not stop you getting this grant." },
                { q: "Can I get it on a home I rent out?", a: "Yes. Landlords can apply for homes they own. If you rent, your landlord needs to make the application." },
                { q: "What happens if my install is delayed?", a: "The heat pump must be fitted and commissioned within 120 days of the application. We only apply once your install date is booked, so the clock is never tight." },
                { q: "Does the £9,000 grant last forever?", a: "No. The higher grant for homes off the gas grid runs until 31 March 2027. After that, the standard grant applies unless the government extends it." },
              ]}
            />
          </div>
        </section>

        <CtaBand title="See your grant" accent="in two minutes." text="Tell us your postcode, your home and how you heat it now. We show your grant, your price and your saving straight away." />
      </main>
      <Footer home="index.html" />
    </>
  );
}
