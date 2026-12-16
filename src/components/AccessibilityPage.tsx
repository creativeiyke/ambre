"use client";

import { Contrast, Keyboard, Mail, MousePointerClick, Pause, Phone, ScanText, ZoomIn } from "lucide-react";
import { Footer } from "./Story";
import { Nav } from "./Intro";
import { Label, Lines, Reveal, HOME, page } from "./ui";
import { SectionHead, wrap } from "./Sub";

const can = [
  { icon: ZoomIn, t: "Zoom to 400%", d: "Text reflows into one column, so nothing is cut off or needs side scrolling." },
  { icon: Keyboard, t: "Use a keyboard only", d: "Every link, button and form control can be reached with Tab, and shows a clear focus ring." },
  { icon: ScanText, t: "Use a screen reader", d: "Pages use proper headings, landmarks and labels, and live figures are announced as they change." },
  { icon: Pause, t: "Turn off motion", d: "If your device is set to reduce motion, scroll animations and the opening loader are switched off." },
  { icon: Contrast, t: "Read text clearly", d: "Main reading text is at least 16px, and text colours are checked against contrast guidance." },
  { icon: MousePointerClick, t: "Skip the scrolling", d: "Scroll-driven sections, like the room-by-room tour, can also be moved with buttons." },
];

const checks = [
  ["Automated checks (axe-core)", "Every page", "RESULT_AXE"],
  ["Keyboard only", "Every page", "Passed"],
  ["Zoom to 400% at 1280px", "Every page", "Passed"],
  ["Reduced motion setting", "Every page", "Passed"],
  ["Form errors and labels", "Contact, home check", "Passed"],
  ["Screen reader walk-through", "Every page", "Planned"],
];

const limits = [
  "The background video in the hero has no sound and no story to follow, so it has no captions. You can pause it with your browser or device settings.",
  "Some photos are decorative. Where a photo carries meaning, it has a written description.",
  "This is a concept site. A full test with screen reader users has not been carried out yet.",
];

export function AccessibilityPage({ axe }: { axe: string }) {
  return (
    <>
      <Nav home={HOME} />
      <main>
        <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-40">
          <div aria-hidden className="pointer-events-none absolute left-1/3 top-0 h-[560px] w-[560px] rounded-full bg-cold/10 blur-[120px]" />
          <div className={`${wrap} relative grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-20`}>
            <div className="flex flex-col gap-7">
              <Label n="—">Accessibility</Label>
              <h1 className="text-[clamp(48px,6.4vw,112px)] font-light leading-[0.94] tracking-[-0.04em]">
                <Lines lines={["Warm homes,", <span key="a" className="serif text-amber">for everyone.</span>]} />
              </h1>
              <Reveal delay={0.2}>
                <p className="max-w-[620px] text-[19px] leading-[1.5] text-mute-2">
                  Many people deciding on a heat pump are older, or use a screen reader, a magnifier or a keyboard. This site is built so everyone can get their price, read the details and contact us without help.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="rounded-[28px] border border-line bg-ink-2 p-7 lg:p-9">
                <p className="text-[14px] uppercase tracking-[0.14em] text-mute">Our standard</p>
                <p className="mt-4 text-[clamp(56px,5vw,88px)] font-light leading-[0.9] tracking-[-0.04em]">
                  WCAG <span className="text-amber">2.2</span> AA
                </p>
                <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber" aria-hidden />
                  <p className="text-[17px]">Partly compliant</p>
                </div>
                <p className="mt-2 text-[15px] leading-[1.5] text-mute-2">We meet most of the standard. The gaps we know about are listed below.</p>
                <p className="mt-6 text-[14px] text-mute">Last reviewed 16 December 2026</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-paper py-24 text-ink lg:py-32">
          <div className={wrap}>
            <SectionHead n="01" label="What you can do" title="Use it" accent="your way." light>
              You should be able to do all of these on any page of this site. If something gets in your way, tell us.
            </SectionHead>
            <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {can.map(({ icon: Icon, t, d }, i) => (
                <Reveal as="li" key={t} delay={(i % 3) * 0.07} className="group flex h-full gap-5 rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(11,22,34,.35)] lg:p-8">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-amber transition group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <p className="text-[21px] leading-snug">{t}</p>
                      <p className="mt-2 text-[16px] leading-[1.5] text-ink/65">{d}</p>
                    </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${wrap} grid grid-cols-1 gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20 lg:py-32`}>
          <SectionHead n="02" label="How we checked" stack title="Tested," accent="not assumed.">
            Every release is checked before it goes live. These are the latest results for this site.
          </SectionHead>
          <div>
            <table className="w-full border-collapse text-left text-[17px]">
              <caption className="sr-only">Accessibility checks and results</caption>
              <thead>
                <tr className="border-b border-line text-[14px] uppercase tracking-[0.12em] text-mute">
                  <th scope="col" className="pb-4 font-normal">Check</th>
                  <th scope="col" className="hidden pb-4 font-normal sm:table-cell">Where</th>
                  <th scope="col" className="pb-4 text-right font-normal">Result</th>
                </tr>
              </thead>
              <tbody>
                {checks.map(([c, w, r]) => {
                  const res = r === "RESULT_AXE" ? axe : r;
                  const planned = res === "Planned";
                  return (
                    <tr key={c} className="border-b border-line">
                      <th scope="row" className="py-5 pr-4 font-normal">{c}</th>
                      <td className="hidden py-5 pr-4 text-mute-2 sm:table-cell">{w}</td>
                      <td className="py-5 text-right">
                        <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[15px] ${planned ? "bg-ink-3 text-mute-2" : "bg-[#173326] text-[#8fd6a6]"}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${planned ? "bg-mute" : "bg-[#8fd6a6]"}`} aria-hidden />
                          {res}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="border-t border-line">
          <div className={`${wrap} grid grid-cols-1 gap-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-20 lg:py-32`}>
            <SectionHead n="03" label="Known gaps" stack title="What is not" accent="right yet." />
            <ol className="flex flex-col">
              {limits.map((l, i) => (
                <Reveal as="li" key={l} delay={i * 0.06} y={14} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 border-t border-line py-7 text-[18px] leading-[1.55] text-mute-2 last:border-b">
                    <span className="text-[15px] text-amber">0{i + 1}</span>
                    {l}
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="grid gap-10 rounded-[32px] bg-paper px-6 py-14 text-ink sm:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:px-14 lg:py-20">
            <div className="flex flex-col gap-5">
              <Label n="04" light>
                Need something different?
              </Label>
              <h2 className="text-[clamp(40px,4.6vw,76px)] font-light leading-[0.94] tracking-[-0.04em]">
                <Lines lines={["Ask, and we will", <span key="a" className="serif text-ink/65">make it work.</span>]} />
              </h2>
              <p className="max-w-[560px] text-[18px] leading-[1.5] text-ink/70">
                We can send your quote in large print, talk it through on the phone, or bring a printed guide on survey day. We reply within two working days.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a href="tel:01210000000" className="flex items-center justify-between rounded-2xl bg-white p-5 text-[19px] transition hover:bg-ink hover:text-paper">
                <span className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-[#b4492c]" aria-hidden /> 0121 000 0000
                </span>
                <span className="text-[14px] opacity-60">Call</span>
              </a>
              <a href={page("contact")} className="flex items-center justify-between rounded-2xl bg-white p-5 text-[19px] transition hover:bg-ink hover:text-paper">
                <span className="flex items-center gap-4">
                  <Mail className="h-5 w-5 text-[#b4492c]" aria-hidden /> Send us a message
                </span>
                <span className="text-[14px] opacity-60">Contact</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer home={HOME} />
    </>
  );
}
