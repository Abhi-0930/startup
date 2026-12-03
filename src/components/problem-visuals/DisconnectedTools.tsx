"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Icon } from "@phosphor-icons/react";
import { AddressBook } from "@phosphor-icons/react/dist/ssr/AddressBook";
import { Table } from "@phosphor-icons/react/dist/ssr/Table";
import { Receipt } from "@phosphor-icons/react/dist/ssr/Receipt";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { Package } from "@phosphor-icons/react/dist/ssr/Package";
import { Headset } from "@phosphor-icons/react/dist/ssr/Headset";
import { ChartLineUp } from "@phosphor-icons/react/dist/ssr/ChartLineUp";
import { ShoppingCart } from "@phosphor-icons/react/dist/ssr/ShoppingCart";
import { CreditCard } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 01 visual: "Your tools don't talk to each other."

  A wheel of business-tool cards swings slowly around a hub. First every tool is
  out of sync and three of them show different revenue numbers. Then data lines
  connect each card to the hub, every tag turns green and the numbers agree.

  Everything is laid out on a fixed 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;
const HUB_X = 400;
const HUB_Y = 990; // hub centre sits below the stage
const RADIUS = 720; // distance from hub centre to card centre
const HUB_R = 460; // radius of the grey dome
const CARD_W = 212;
const CARD_H = 300;
const STEP = 19; // degrees between cards

const SILO_MS = 3400;
const SYNC_MS = 5600;

const TRUE_REVENUE = "₹12.4L";

type Tone = "light" | "dark" | "paper" | "accent";
type Phase = "silo" | "synced";

type Tool = {
  name: string;
  icon: Icon;
  tone: Tone;
  body: (phase: Phase) => React.ReactNode;
};

const toneClasses: Record<Tone, string> = {
  light: "bg-white text-ink",
  dark: "bg-ink text-white",
  paper: "bg-[#f4f3ef] text-ink",
  accent: "bg-accent text-white",
};

/* ---------- small building blocks for card bodies ---------- */

function Value({ phase, silo, label }: { phase: Phase; silo: string; label: string }) {
  const value = phase === "synced" ? TRUE_REVENUE : silo;
  return (
    <div>
      <p className="text-[11px] opacity-60">{label}</p>
      <div className="relative mt-1 h-[34px] overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={value}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-[28px] font-medium leading-none tracking-[-0.04em]"
          >
            {value}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <span className={cn("block h-[7px] rounded-full bg-current opacity-15", className)} style={{ width: w }} />
);

/* ---------- the tools on the wheel ---------- */

const tools: Tool[] = [
  {
    name: "Payments",
    icon: CreditCard,
    tone: "light",
    body: () => (
      <div className="mt-6 space-y-3">
        <div className="rounded-xl bg-ink/[0.04] p-3">
          <p className="text-[11px] opacity-60">Payment received</p>
          <p className="mt-1 text-[20px] font-medium tracking-tight">₹24,000</p>
        </div>
        <Bar w="70%" />
        <Bar w="50%" />
      </div>
    ),
  },
  {
    name: "Orders",
    icon: ShoppingCart,
    tone: "accent",
    body: () => (
      <div className="mt-6">
        <p className="text-[11px] opacity-80">Orders today</p>
        <p className="mt-1 text-[40px] font-medium leading-none tracking-[-0.05em]">148</p>
        <div className="mt-5 space-y-2.5">
          <Bar w="85%" className="opacity-40" />
          <Bar w="60%" className="opacity-40" />
          <Bar w="72%" className="opacity-40" />
        </div>
      </div>
    ),
  },
  {
    name: "CRM",
    icon: AddressBook,
    tone: "light",
    body: (phase) => (
      <div className="mt-5">
        <Value phase={phase} silo="₹12.4L" label="Pipeline revenue" />
        <div className="mt-5 space-y-3">
          {[78, 60, 68].map((w) => (
            <div key={w} className="flex items-center gap-2.5">
              <span className="h-6 w-6 shrink-0 rounded-full bg-ink/10" />
              <Bar w={`${w}%`} />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Spreadsheet",
    icon: Table,
    tone: "paper",
    body: (phase) => (
      <div className="mt-5">
        <Value phase={phase} silo="₹11.9L" label="Sales_final_v3.xlsx" />
        <div className="mt-4 grid grid-cols-3 gap-1">
          {Array.from({ length: 15 }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-[18px] rounded-[3px]",
                i === 7 ? "bg-accent/80" : i % 3 === 0 ? "bg-ink/15" : "bg-ink/[0.07]"
              )}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Accounts",
    icon: Receipt,
    tone: "dark",
    body: (phase) => (
      <div className="mt-5">
        <Value phase={phase} silo="₹12.1L" label="Revenue this month" />
        <div className="mt-5 space-y-2.5">
          {["INV-204", "INV-205", "INV-206"].map((inv) => (
            <div key={inv} className="flex items-center justify-between text-[11px]">
              <span className="opacity-70">{inv}</span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 opacity-80">Paid</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Inbox",
    icon: EnvelopeSimple,
    tone: "light",
    body: () => (
      <div className="mt-5 space-y-2.5">
        {["Re: order status", "Invoice query", "Stock update?"].map((subject, i) => (
          <div key={subject} className="rounded-lg bg-ink/[0.04] p-2.5">
            <p className="text-[11px] font-medium">{subject}</p>
            <Bar w={`${80 - i * 15}%`} className="mt-1.5 h-[5px]" />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Inventory",
    icon: Package,
    tone: "dark",
    body: () => (
      <div className="mt-6 space-y-3.5">
        {[
          ["Ragi mix", 82],
          ["Filter coffee", 46],
          ["Jaggery", 64],
          ["Honey", 28],
        ].map(([label, w]) => (
          <div key={label as string}>
            <p className="text-[10px] opacity-60">{label}</p>
            <span className="mt-1 block h-[6px] rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-white/70" style={{ width: `${w}%` }} />
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Support",
    icon: Headset,
    tone: "paper",
    body: () => (
      <div className="mt-6 space-y-2.5">
        <div className="w-[85%] rounded-xl rounded-bl-sm bg-white p-2.5 text-[11px] shadow-sm">Where is my order?</div>
        <div className="ml-auto w-[80%] rounded-xl rounded-br-sm bg-ink p-2.5 text-[11px] text-white">Checking, one sec…</div>
        <p className="pt-2 text-[11px] opacity-60">12 open tickets</p>
      </div>
    ),
  },
  {
    name: "Analytics",
    icon: ChartLineUp,
    tone: "dark",
    body: () => (
      <div className="mt-5">
        <p className="text-[11px] opacity-60">Weekly visitors</p>
        <p className="mt-1 text-[24px] font-medium tracking-tight">8,240</p>
        <svg viewBox="0 0 150 60" className="mt-3 w-full" aria-hidden="true">
          <path d="M0 50 L25 42 L50 46 L75 28 L100 32 L125 14 L150 18" fill="none" stroke="#ff5c00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 50 L25 42 L50 46 L75 28 L100 32 L125 14 L150 18 L150 60 L0 60 Z" fill="#ff5c00" opacity="0.15" />
        </svg>
      </div>
    ),
  },
];

const MID = (tools.length - 1) / 2;

function StatusPill({ phase, tone }: { phase: Phase; tone: Tone }) {
  const onDark = tone === "dark" || tone === "accent";
  const synced = phase === "synced";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors duration-500",
        synced
          ? onDark
            ? "bg-white/15 text-white"
            : "bg-emerald-50 text-emerald-700"
          : onDark
            ? "bg-white/15 text-white"
            : "bg-red-50 text-red-600"
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full transition-colors duration-500",
          synced ? "bg-emerald-400" : "bg-red-400"
        )}
      />
      {synced ? "Synced" : "Out of sync"}
    </span>
  );
}

function ToolCard({ tool, phase }: { tool: Tool; phase: Phase }) {
  const IconComponent = tool.icon;
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col rounded-[18px] p-4 shadow-[0_18px_40px_-18px_rgba(11,13,18,0.45)]",
        toneClasses[tool.tone]
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-lg",
            tool.tone === "dark" || tool.tone === "accent" ? "bg-white/10" : "bg-ink/[0.06]"
          )}
        >
          <IconComponent size={16} weight="duotone" />
        </span>
        <span className="text-[13px] font-medium">{tool.name}</span>
      </div>
      <div className="flex-1">{tool.body(phase)}</div>
      <div>
        <StatusPill phase={phase} tone={tool.tone} />
      </div>
    </div>
  );
}

export default function DisconnectedTools() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("silo");

  // Loop: out of sync -> connected -> out of sync ...
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setTimeout(
      () => setPhase((p) => (p === "silo" ? "synced" : "silo")),
      phase === "silo" ? SILO_MS : SYNC_MS
    );
    return () => window.clearTimeout(id);
  }, [phase, reduceMotion]);

  // Visitors who prefer less motion see the finished, connected state.
  const shownPhase: Phase = reduceMotion ? "synced" : phase;
  const synced = shownPhase === "synced";

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-[#ecebe7]" aria-hidden="true">
      <div
        className="absolute left-1/2 top-0"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          // Anchor to the top so wider/shorter panels crop the dome, never the status pill.
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* Status pill */}
        <div className="absolute left-1/2 top-7 z-20 -translate-x-1/2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shownPhase}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium shadow-sm",
                synced ? "bg-ink text-white" : "bg-white text-ink"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", synced ? "bg-emerald-400" : "bg-red-500")} />
              {synced ? "Everything in sync" : "3 tools, 3 different numbers"}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hub origin */}
        <div className="absolute" style={{ left: HUB_X, top: HUB_Y, width: 0, height: 0 }}>
          {/* Grey dome */}
          <div
            className="absolute rounded-full"
            style={{
              left: -HUB_R,
              top: -HUB_R,
              width: HUB_R * 2,
              height: HUB_R * 2,
              background: "linear-gradient(180deg, #c9c8c3 0%, #a9a8a3 40%, #8f8e89 100%)",
              boxShadow: "inset 0 2px 0 rgba(255,255,255,0.6)",
            }}
          />
          {/* Glow when connected */}
          <motion.div
            className="absolute rounded-full"
            style={{ left: -HUB_R, top: -HUB_R, width: HUB_R * 2, height: HUB_R * 2 }}
            animate={{
              boxShadow: synced
                ? "0 -10px 60px 0 rgba(255,92,0,0.35), inset 0 6px 30px rgba(255,92,0,0.25)"
                : "0 0 0 0 rgba(255,92,0,0)",
            }}
            transition={{ duration: 0.8 }}
          />

          {/* The wheel */}
          <motion.div
            className="absolute left-0 top-0"
            animate={reduceMotion ? { rotate: 0 } : { rotate: [-9, 9] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: (SILO_MS + SYNC_MS) / 1000, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
            }
          >
            {tools.map((tool, i) => {
              const angle = (i - MID) * STEP;
              const cardTop = RADIUS + CARD_H / 2; // distance from hub to the card's top edge
              const gapStart = HUB_R; // dome surface
              const gapEnd = RADIUS - CARD_H / 2; // card's bottom edge
              return (
                <div key={tool.name}>
                  {/* Connector from dome to card */}
                  <div
                    className="absolute"
                    style={{
                      left: -1,
                      top: -gapEnd,
                      width: 2,
                      height: gapEnd - gapStart,
                      transformOrigin: `1px ${gapEnd}px`,
                      transform: `rotate(${angle}deg)`,
                    }}
                  >
                    <motion.span
                      className="block h-full w-full origin-bottom rounded-full"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(to top, #ff5c00 0 6px, transparent 6px 12px)",
                        backgroundSize: "2px 24px",
                      }}
                      initial={false}
                      animate={
                        synced
                          ? { scaleY: 1, opacity: 1, backgroundPositionY: ["0px", "-24px"] }
                          : { scaleY: 0, opacity: 0 }
                      }
                      transition={
                        synced
                          ? {
                              scaleY: { duration: 0.6, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] },
                              opacity: { duration: 0.3, delay: 0.05 * i },
                              backgroundPositionY: { duration: 0.6, repeat: Infinity, ease: "linear" },
                            }
                          : { duration: 0.4 }
                      }
                    />
                  </div>

                  {/* Card */}
                  <div
                    className="absolute"
                    style={{
                      left: -CARD_W / 2,
                      top: -cardTop,
                      width: CARD_W,
                      height: CARD_H,
                      transformOrigin: `${CARD_W / 2}px ${cardTop}px`,
                      transform: `rotate(${angle}deg)`,
                    }}
                  >
                    <ToolCard tool={tool} phase={shownPhase} />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
