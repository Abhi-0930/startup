"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 02 visual: "Your team is buried in manual work."

  Feature-list style reveal: accent lines draw in, task titles slide up from behind a
  mask, and a counter adds up the hours lost each week. Then every task flips to
  "Automated" and the counter becomes hours saved. Then it all slides away and loops.

  Designed on an 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;

const ENTER_MS = 4200;
const AUTO_MS = 4200;
const EXIT_MS = 900;

const EASE = [0.16, 1, 0.3, 1] as const;

type Phase = "enter" | "automated" | "exit";

const tasks = [
  { title: ["Copying orders into", "the spreadsheet"], hours: 4 },
  { title: ["Chasing invoice", "approvals"], hours: 3 },
  { title: ["Sending the weekly", "sales report"], hours: 2 },
  { title: ["Replying to", "“Where's my order?”"], hours: 3 },
];

const TOTAL_HOURS = tasks.reduce((sum, t) => sum + t.hours, 0);

/** A line of text that slides up from behind a mask. */
function MaskLine({
  children,
  show,
  delay,
  className,
}: {
  children: React.ReactNode;
  show: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <span className={cn("block overflow-hidden pb-[0.08em]", className)}>
      <motion.span
        className="block"
        initial={false}
        animate={{ y: show ? "0%" : "110%" }}
        transition={{ duration: 0.7, delay: show ? delay : 0, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function TaskItem({ task, index, phase }: { task: (typeof tasks)[number]; index: number; phase: Phase }) {
  const shown = phase !== "exit";
  const automated = phase === "automated";
  const base = 0.35 + index * 0.45; // stagger each task

  return (
    <div className="relative">
      {/* Top line draws in, then turns orange once automated */}
      <motion.span
        className="block h-[3px] origin-left rounded-full"
        initial={false}
        animate={{
          scaleX: shown ? 1 : 0,
          backgroundColor: automated ? "#ff5c00" : "#3b3f4a",
        }}
        transition={{
          scaleX: { duration: 0.8, delay: shown ? base : 0, ease: EASE },
          backgroundColor: { duration: 0.5, delay: automated ? index * 0.18 : 0 },
        }}
        style={{ width: 300 }}
      />

      <div className="mt-5 text-[26px] font-medium leading-[1.12] tracking-[-0.03em] text-white">
        {task.title.map((line, li) => (
          <MaskLine key={line} show={shown} delay={base + 0.15 + li * 0.1}>
            {line}
          </MaskLine>
        ))}
      </div>

      {/* Status: hours lost -> automated */}
      <div className="relative mt-4 h-[26px] overflow-hidden text-[16px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown && (
            <motion.span
              key={automated ? "auto" : "manual"}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-110%" }}
              transition={{ duration: 0.55, delay: automated ? index * 0.18 : base + 0.35, ease: EASE }}
              className={cn(
                "flex items-center gap-2",
                automated ? "text-accent" : "text-white/50"
              )}
            >
              {automated ? (
                <>
                  <CheckCircle size={18} weight="fill" />
                  Automated
                </>
              ) : (
                <>Manual · {task.hours} hrs a week</>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Short closing line, like the reference */}
      <motion.span
        className="mt-4 block h-[3px] origin-left rounded-full bg-white/15"
        initial={false}
        animate={{ scaleX: shown ? 1 : 0 }}
        transition={{ duration: 0.6, delay: shown ? base + 0.5 : 0, ease: EASE }}
        style={{ width: 70 + index * 14 }}
      />
    </div>
  );
}

export default function ManualWork() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("enter");

  // Loop: enter -> automated -> exit -> enter ...
  useEffect(() => {
    if (reduceMotion) return;
    const next: Record<Phase, Phase> = { enter: "automated", automated: "exit", exit: "enter" };
    const wait: Record<Phase, number> = { enter: ENTER_MS, automated: AUTO_MS, exit: EXIT_MS };
    const id = window.setTimeout(() => setPhase(next[phase]), wait[phase]);
    return () => window.clearTimeout(id);
  }, [phase, reduceMotion]);

  const shownPhase: Phase = reduceMotion ? "automated" : phase;
  const automated = shownPhase === "automated";
  const shown = shownPhase !== "exit";

  // Hours counter: counts up while the tasks appear
  const hours = useMotionValue(reduceMotion ? TOTAL_HOURS : 0);
  const hoursText = useTransform(hours, (v) => Math.round(v).toString());
  useEffect(() => {
    if (reduceMotion) return;
    if (shownPhase === "enter") {
      hours.set(0);
      const controls = animate(hours, TOTAL_HOURS, { duration: 2.6, delay: 0.4, ease: "easeOut" });
      return () => controls.stop();
    }
  }, [shownPhase, hours, reduceMotion]);

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-ink" aria-hidden="true">
      <div
        className="absolute left-1/2 top-0"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* Soft accent glow that warms up once automated */}
        <motion.div
          className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent blur-[140px]"
          initial={false}
          animate={{ opacity: automated ? 0.28 : 0.08 }}
          transition={{ duration: 1 }}
        />

        {/* Counter */}
        <div className="absolute left-[70px] top-[46px] flex items-end gap-5">
          <MaskLine show={shown} delay={0.1} className="text-[64px] font-medium leading-none tracking-[-0.05em] text-white">
            <span className={cn("transition-colors duration-500", automated && "text-accent")}>
              <motion.span>{hoursText}</motion.span> hrs
            </span>
          </MaskLine>
          <div className="relative mb-2 h-[44px] w-[300px] overflow-hidden text-[16px] leading-snug">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown && (
                <motion.p
                  key={automated ? "saved" : "lost"}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className={automated ? "text-white" : "text-white/55"}
                >
                  {automated ? "saved every week with automation" : "spent on manual work this week"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Task grid */}
        <div className="absolute left-[70px] top-[160px] grid grid-cols-2 gap-x-[60px] gap-y-[28px]">
          {tasks.map((task, i) => (
            <TaskItem key={task.title.join(" ")} task={task} index={i} phase={shownPhase} />
          ))}
        </div>
      </div>
    </div>
  );
}
