"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Container, Eyebrow } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";

const statement =
  "We're a team of engineers, designers and AI people. Whether it's a website, a mobile app, an AI agent, an ERP or a smart contract, we can build it for you and keep it running.";

const commitments = [
  { value: "30 days", label: "Typical MVP launch", detail: "Most first versions go live in about a month." },
  { value: "3 months", label: "Free maintenance", detail: "Included after every launch." },
  { value: "Fixed", label: "Price, agreed upfront", detail: "You'll know the cost before we start." },
];

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {children}
    </motion.span>
  );
}

export default function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section className="bg-surface py-24 md:py-36">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow>Who we are</Eyebrow>
          </div>
          <div className="md:col-span-9">
            {/* Full sentence for assistive tech; animated words are presentational. */}
            <p className="sr-only">{statement}</p>
            <p
              ref={ref}
              aria-hidden="true"
              className="font-medium text-ink tracking-[-0.03em] leading-[1.15] text-[clamp(1.5rem,2.7vw,2.4rem)]"
            >
              {words.map((word, i) => {
                const start = i / words.length;
                return (
                  <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                    {word}
                  </Word>
                );
              })}
            </p>
          </div>
        </div>

        <ul className="mt-20 md:mt-28 grid border-t border-line md:grid-cols-3">
          {commitments.map((item, i) => (
            <Reveal
              as="li"
              key={item.label}
              delay={i * 0.08}
              className="border-b border-line py-10 md:border-b-0 md:border-r md:px-10 md:first:pl-0 md:last:border-r-0"
            >
              <p className="font-medium tracking-[-0.04em] text-ink text-[clamp(2.75rem,5vw,4.5rem)] leading-none">{item.value}</p>
              <p className="mt-5 text-[17px] font-medium text-ink">{item.label}</p>
              <p className="mt-1.5 text-[15px] text-muted">{item.detail}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
