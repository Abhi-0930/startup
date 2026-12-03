"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import DisconnectedTools from "@/components/problem-visuals/DisconnectedTools";
import ManualWork from "@/components/problem-visuals/ManualWork";
import AiStart from "@/components/problem-visuals/AiStart";
import LegacySystems from "@/components/problem-visuals/LegacySystems";
import CyberAttacks from "@/components/problem-visuals/CyberAttacks";
import LosingCustomers from "@/components/problem-visuals/LosingCustomers";

type Media =
  | { type: "video"; src: string }
  | { type: "image"; src: string }
  | { type: "disconnected-tools" }
  | { type: "manual-work" }
  | { type: "ai-start" }
  | { type: "legacy-systems" }
  | { type: "cyber-attacks" }
  | { type: "losing-customers" };

type Problem = {
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  source: { name: string; url: string };
  fix: string;
  media: Media;
};

// The problems businesses mention most in recent surveys (2025-26), and how we fix each one.
const problems: Problem[] = [
  {
    title: "Your tools don't talk to each other",
    description:
      "Sales lives in one app, accounts in another and operations in a spreadsheet. Your team ends up copying data between them, and still can't fully trust the numbers.",
    stat: "77%",
    statLabel: "of workers have to reconcile conflicting data from different tools",
    source: { name: "Workday, 2026", url: "https://blog.workday.com/en-us/new-research-reveals-reason-work-feels-harder.html" },
    fix: "We connect your systems, or replace the worst of them with one ERP or CRM built around how you work. You get one source of truth and dashboards you can rely on.",
    media: { type: "disconnected-tools" },
  },
  {
    title: "Your team is buried in manual work",
    description:
      "Data entry, chasing approvals, sending the same report every week. It's slow, it's boring, and it's where most mistakes creep in.",
    stat: "1 in 5",
    statLabel: "workers lose more than seven hours a week to manual integration tasks",
    source: { name: "Workday, 2026", url: "https://blog.workday.com/en-us/new-research-reveals-reason-work-feels-harder.html" },
    fix: "We automate the repetitive parts with workflows and AI agents, so the routine work gets done on its own and your people can focus on the work that needs them.",
    media: { type: "manual-work" },
  },
  {
    title: "You know AI matters, but not where to start",
    description:
      "Most businesses want to use AI, but don't have the in-house skills to pick the right use case, connect it to their data and make it reliable.",
    stat: "78%",
    statLabel: "of UK businesses planning to adopt AI say limited skills are holding them back",
    source: {
      name: "UK Government AI Adoption Survey, 2026",
      url: "https://www.gov.uk/government/publications/ai-adoption-survey-2026/ai-adoption-survey-report-2026-executive-summary",
    },
    fix: "We bring the AI expertise. We find a use case that clearly pays off, build it properly on your own data, and help your team start using it.",
    media: { type: "ai-start" },
  },
  {
    title: "Old systems are holding you back",
    description:
      "Legacy software is expensive to maintain, hard to change and won't connect to modern tools or AI. Every new idea gets stuck behind it.",
    stat: "88%",
    statLabel: "of IT leaders worry technical debt stops them keeping up with competitors",
    source: {
      name: "Pegasystems, 2025",
      url: "https://www.itpro.com/business/digital-transformation/enterprises-want-to-tackle-technical-debt-but-theyre-caught-in-a-vicious-legacy-dependency-cycle-and-its-costing-them-customers",
    },
    fix: "We modernise in stages. We rebuild the parts that hurt most first, move your data across safely, and keep the business running while we do it.",
    media: { type: "legacy-systems" },
  },
  {
    title: "Cyber attacks keep getting harder to stop",
    description:
      "Smaller businesses are now a favourite target. One breach can mean lost data, days of downtime and customers who stop trusting you.",
    stat: "1 in 4",
    statLabel: "small businesses were breached in the past year, most of them despite having security tools",
    source: { name: "Proton, 2026", url: "https://proton.me/business/blog/smb-cybersecurity-report" },
    fix: "We audit your apps and infrastructure, fix the weak spots, and set up monitoring and backups, so problems get caught early and you can recover quickly.",
    media: { type: "cyber-attacks" },
  },
  {
    title: "Customers leave before they ever buy",
    description:
      "If your website is slow, confusing or doesn't let people book, order or pay online, they'll go to a competitor that does.",
    stat: "50%",
    statLabel: "of consumers are less likely to trust a slow website",
    source: { name: "Queue-it, 2025", url: "https://queue-it.com/blog/consumer-trust-statistics/" },
    fix: "We build fast, modern websites and apps with online booking, ordering and payments built in, so more of your visitors turn into customers.",
    media: { type: "losing-customers" },
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Plays while visible (unless the visitor prefers reduced motion). */
function AutoVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={`${src}#t=0.1`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      className="h-full w-full object-cover"
    />
  );
}

function MediaView({ media, sizes }: { media: Media; sizes: string }) {
  if (media.type === "video") return <AutoVideo src={media.src} />;
  if (media.type === "image") return <Image src={media.src} alt="" fill sizes={sizes} className="object-cover" />;
  if (media.type === "disconnected-tools") return <DisconnectedTools />;
  if (media.type === "manual-work") return <ManualWork />;
  if (media.type === "ai-start") return <AiStart />;
  if (media.type === "legacy-systems") return <LegacySystems />;
  if (media.type === "cyber-attacks") return <CyberAttacks />;
  if (media.type === "losing-customers") return <LosingCustomers />;
  return null;
}

/** One problem in the scrolling list. Reports itself as active when it crosses the middle of the screen. */
function ProblemItem({
  item,
  index,
  active,
  onActive,
}: {
  item: Problem;
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div
      ref={ref}
      className={cn(
        "border-t border-line-strong py-12 transition-opacity duration-500 lg:flex lg:min-h-[75vh] lg:flex-col lg:justify-center lg:py-16",
        active ? "lg:opacity-100" : "lg:opacity-30"
      )}
    >
      {/* Mobile: each problem gets its own visual */}
      <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[20px] bg-white ring-1 ring-line lg:hidden">
        <MediaView media={item.media} sizes="100vw" />
      </div>

      <p className="text-[13px] tabular-nums text-subtle">Problem {pad(index + 1)}</p>
      <h3 className="mt-4 font-medium tracking-[-0.03em] text-ink text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.1]">
        {item.title}
      </h3>
      <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">{item.description}</p>

      {/* The number behind the problem */}
      <div className="mt-8 flex max-w-lg items-start gap-5 border-l-2 border-accent pl-5">
        <p className="shrink-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-ink">{item.stat}</p>
        <div>
          <p className="text-[14px] leading-snug text-ink">{item.statLabel}</p>
          <a
            href={item.source.url}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="mt-1.5 inline-flex items-center gap-1 text-[12px] text-subtle underline-offset-2 hover:text-ink hover:underline"
          >
            Source: {item.source.name}
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-8 flex max-w-lg gap-4 rounded-[20px] bg-white p-6 ring-1 ring-line">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white" aria-hidden="true">
          <ArrowDownRight size={18} strokeWidth={2} />
        </span>
        <div>
          <p className="text-[14px] font-medium text-ink">How we fix it</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.fix}</p>
        </div>
      </div>
    </div>
  );
}

export default function Challenges() {
  const [active, setActive] = useState(0);
  const current = problems[active];

  return (
    <Section id="challenges" tone="paper">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="03">The problems we solve</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                Sound familiar?
                <br />
                <span className="text-subtle">We fix these all the time.</span>
              </h2>
            </Reveal>
          </div>
          <p className="type-lead md:col-span-4">
            The problems businesses tell us about most right now, backed by recent research, and what we do about each one.
          </p>
        </div>

        <div className="mt-16 md:mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky media panel (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[15vh]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink ring-1 ring-line">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <MediaView media={current.media} sizes="(min-width: 1024px) 600px, 0px" />
                  </motion.div>
                </AnimatePresence>
                {/* Caption only over photos/videos; the coded scenes carry their own story */}
                {(current.media.type === "video" || current.media.type === "image") && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 pt-24">
                    <p className="text-[13px] tabular-nums text-white/60">
                      {pad(active + 1)} / {pad(problems.length)}
                    </p>
                    <p className="mt-1 text-[19px] font-medium tracking-tight text-white">{current.title}</p>
                  </div>
                )}
              </div>

              {/* Progress segments */}
              <div
                className="mt-6 grid gap-2"
                style={{ gridTemplateColumns: `repeat(${problems.length}, minmax(0, 1fr))` }}
                aria-hidden="true"
              >
                {problems.map((p, i) => (
                  <span key={p.title} className="h-1 overflow-hidden rounded-full bg-line-strong">
                    <motion.span
                      className="block h-full origin-left bg-ink"
                      initial={false}
                      animate={{ scaleX: i <= active ? 1 : 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling problems */}
          <div className="lg:col-span-6">
            {problems.map((item, i) => (
              <ProblemItem key={item.title} item={item} index={i} active={active === i} onActive={setActive} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
