"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, Snowflake, Smartphone, Volume2 } from "lucide-react";
import { useRef } from "react";
import { Label, Photo, Reveal } from "./ui";

const specs = [
  { icon: Volume2, k: "42 dB", v: "Quieter than a fridge, one metre away" },
  { icon: Snowflake, k: "−20°", v: "Keeps heating on the coldest nights" },
  { icon: Leaf, k: "3.5×", v: "Heat out for every unit of electricity in" },
  { icon: Smartphone, k: "1 app", v: "Heating and hot water, from your phone" },
];

export function Product() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1]);
  return (
    <section id="product" ref={ref} className="px-3 pb-24 sm:px-4 lg:pb-32">
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden rounded-[32px]">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <Photo name="unit_sun" alt="The Ambre One heat pump standing against a timber-clad wall in late afternoon sun" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
        <div className="relative flex h-full flex-col justify-end gap-5 p-6 sm:p-10 lg:p-14">
          <Label n="—">Ambre One</Label>
          <h2 className="max-w-[760px] text-[clamp(44px,6vw,100px)] font-light leading-[0.94] tracking-[-0.04em]">
            Quiet outside.
            <br />
            <span className="serif text-amber">Warm inside.</span>
          </h2>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {specs.map(({ icon: Icon, k, v }, n) => (
          <Reveal key={k} delay={n * 0.07}>
            <div className="flex h-full flex-col gap-6 rounded-[24px] bg-ink-2 p-6 lg:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-3 text-amber">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="text-[clamp(36px,3.4vw,56px)] font-light leading-none tracking-[-0.03em]">{k}</p>
                <p className="mt-3 text-[16px] leading-snug text-mute-2">{v}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-3 px-2 text-[14px] text-mute">Specifications are illustrative for this concept.</p>
    </section>
  );
}
