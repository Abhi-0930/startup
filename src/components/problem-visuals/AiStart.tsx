"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkle } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { Plus } from "@phosphor-icons/react/dist/ssr/Plus";
import { Paperclip } from "@phosphor-icons/react/dist/ssr/Paperclip";
import { Copy } from "@phosphor-icons/react/dist/ssr/Copy";
import { ThumbsUp } from "@phosphor-icons/react/dist/ssr/ThumbsUp";
import { ThumbsDown } from "@phosphor-icons/react/dist/ssr/ThumbsDown";
import { ArrowsClockwise } from "@phosphor-icons/react/dist/ssr/ArrowsClockwise";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { Database } from "@phosphor-icons/react/dist/ssr/Database";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 03 visual: "You know AI matters, but not where to start."

  A glassy prompt bar types a real business question, the view zooms into "Ask AI"
  and a cursor clicks it. A chat card appears, thinks, and answers from the
  business's own data, then the cursor clicks "Send them a reminder". Loops.

  Designed on an 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;
const EASE = [0.16, 1, 0.3, 1] as const;

const QUESTION = "Which customers haven't ordered in 30 days?";

type Phase = "typing" | "zoom" | "card" | "thinking" | "answer" | "action" | "sent";

// How long each phase lasts before moving on (ms)
const DURATION: Record<Phase, number> = {
  typing: 2700,
  zoom: 1300,
  card: 700,
  thinking: 1200,
  answer: 2600,
  action: 1100,
  sent: 2400,
};

const ORDER: Phase[] = ["typing", "zoom", "card", "thinking", "answer", "action", "sent"];

const customers = [
  { name: "Ravi Traders", days: 34 },
  { name: "Sunita Foods", days: 41 },
  { name: "Kiran Bakery", days: 52 },
];

/** A little arrow cursor that glides in and "clicks". */
function Cursor({ from, to, click }: { from: { x: number; y: number }; to: { x: number; y: number }; click: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute left-0 top-0 z-20"
      initial={{ x: from.x, y: from.y, opacity: 0 }}
      animate={{ x: to.x, y: to.y, opacity: 1, scale: click ? [1, 0.82, 1] : 1 }}
      transition={{
        x: { duration: 0.7, ease: EASE },
        y: { duration: 0.7, ease: EASE },
        opacity: { duration: 0.2 },
        scale: { duration: 0.35, delay: 0.75 },
      }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 2 L4 19 L8.5 14.8 L11.6 21.6 L14.6 20.3 L11.5 13.6 L17.6 13.6 Z" fill="#0b0d12" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

function PromptBar({ typed, phase }: { typed: string; phase: Phase }) {
  const zooming = phase === "zoom";
  return (
    <motion.div
      key="bar"
      className="absolute left-1/2 top-1/2 h-16 w-[640px]"
      style={{ x: "-50%", y: "-50%", transformOrigin: "89.5% 50%" }}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: zooming ? 1.55 : 1 }}
      exit={{ opacity: 0, scale: 1.7, filter: "blur(12px)" }}
      transition={{ duration: zooming ? 1 : 0.6, ease: EASE }}
    >
      <div className="flex h-full items-center rounded-full bg-white/80 pl-6 pr-2 shadow-[0_20px_50px_-20px_rgba(11,13,18,0.25)] ring-1 ring-white backdrop-blur-xl">
        <p className="flex-1 truncate text-[17px]">
          {typed ? (
            <span className="text-ink">{typed}</span>
          ) : (
            <span className="text-subtle">Ask about your business…</span>
          )}
          {phase === "typing" && (
            <motion.span
              className="ml-0.5 inline-block h-[18px] w-[2px] translate-y-[3px] bg-ink"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
          )}
        </p>
        <Plus size={18} className="mx-2 text-subtle" />
        <Paperclip size={18} className="mr-3 text-subtle" />
        <div className="relative">
          <motion.span
            className="flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-ink shadow-[0_6px_20px_-8px_rgba(11,13,18,0.35)] ring-1 ring-line"
            animate={zooming ? { scale: [1, 1, 0.93, 1] } : { scale: 1 }}
            transition={zooming ? { duration: 1.1, times: [0, 0.7, 0.8, 1] } : undefined}
          >
            <Sparkle size={18} weight="fill" className="text-accent" />
            Ask AI
          </motion.span>
          {zooming && <Cursor from={{ x: 140, y: 120 }} to={{ x: 62, y: 26 }} click />}
        </div>
      </div>
    </motion.div>
  );
}

function ChatCard({ phase }: { phase: Phase }) {
  const idx = ORDER.indexOf(phase);
  const showThinking = phase === "thinking";
  const showAnswer = idx >= ORDER.indexOf("answer");
  const clicking = phase === "action";
  const sent = phase === "sent";

  return (
    <motion.div
      key="card"
      className="absolute left-1/2 top-1/2 w-[480px]"
      style={{ x: "-50%", y: "-50%" }}
      initial={{ opacity: 0, scale: 0.9, filter: "blur(14px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="rounded-[28px] bg-white/80 p-6 shadow-[0_30px_80px_-30px_rgba(11,13,18,0.35)] ring-1 ring-white backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-white">
              <Sparkle size={15} weight="fill" className="text-accent" />
            </span>
            <span className="text-[15px] font-medium text-ink">Code Loom AI</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
            <Database size={12} weight="fill" />
            Connected to your CRM
          </span>
        </div>

        {/* Question */}
        <div className="mt-5 flex justify-end">
          <p className="max-w-[80%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14px] text-white">{QUESTION}</p>
        </div>

        {/* Thinking / answer */}
        <div className="mt-4 min-h-[210px]">
          <AnimatePresence mode="wait" initial={false}>
            {showThinking && (
              <motion.div
                key="dots"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="inline-flex gap-1.5 rounded-full bg-accent/10 px-3.5 py-2.5"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-accent"
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </motion.div>
            )}

            {showAnswer && (
              <motion.div
                key="answer"
                initial={{ opacity: 0, height: 44 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.6, ease: EASE }}
                className="overflow-hidden rounded-2xl rounded-bl-md bg-[#fff3ea] p-4"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="text-[14px] leading-relaxed text-ink"
                >
                  <strong className="font-medium">38 customers</strong>
                  {" haven't ordered in the last 30 days. Most of them used to order every week."}
                </motion.p>

                <ul className="mt-3 space-y-1.5">
                  {customers.map((c, i) => (
                    <motion.li
                      key={c.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.18, duration: 0.45, ease: EASE }}
                      className="flex items-center justify-between rounded-lg bg-white/80 px-3 py-1.5 text-[12px]"
                    >
                      <span className="font-medium text-ink">{c.name}</span>
                      <span className="text-muted">Last order {c.days} days ago</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3, duration: 0.45, ease: EASE }}
                  className="relative mt-3"
                >
                  <motion.span
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-300",
                      sent ? "bg-emerald-600 text-white" : "bg-ink text-white"
                    )}
                    animate={clicking ? { scale: [1, 1, 0.93, 1] } : { scale: 1 }}
                    transition={clicking ? { duration: 1, times: [0, 0.7, 0.82, 1] } : undefined}
                  >
                    {sent ? (
                      <>
                        <CheckCircle size={16} weight="fill" />
                        Reminder sent to 38 customers
                      </>
                    ) : (
                      "Send them a reminder"
                    )}
                  </motion.span>
                  {clicking && <Cursor from={{ x: 230, y: 70 }} to={{ x: 120, y: 18 }} click />}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="mt-2 flex items-center gap-3.5 border-t border-line pt-3.5 text-subtle">
          <Copy size={16} />
          <ThumbsUp size={16} />
          <ThumbsDown size={16} />
          <ArrowsClockwise size={16} />
        </div>
      </div>
    </motion.div>
  );
}

export default function AiStart() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("typing");
  const [chars, setChars] = useState(0);

  // Advance through the phases, then loop.
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setTimeout(() => {
      const next = ORDER[(ORDER.indexOf(phase) + 1) % ORDER.length];
      if (next === "typing") setChars(0);
      setPhase(next);
    }, DURATION[phase]);
    return () => window.clearTimeout(id);
  }, [phase, reduceMotion]);

  // Type the question one character at a time.
  useEffect(() => {
    if (reduceMotion || phase !== "typing") return;
    if (chars >= QUESTION.length) return;
    const id = window.setTimeout(() => setChars((c) => c + 1), chars === 0 ? 350 : 45);
    return () => window.clearTimeout(id);
  }, [phase, chars, reduceMotion]);

  // Visitors who prefer less motion see the finished answer.
  const shownPhase: Phase = reduceMotion ? "sent" : phase;
  const onBar = shownPhase === "typing" || shownPhase === "zoom";
  const typed = shownPhase === "typing" ? QUESTION.slice(0, chars) : QUESTION;

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-[#f2f1ee]" aria-hidden="true">
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {/* Soft glows */}
        <motion.div
          className="absolute left-[150px] top-[110px] h-[380px] w-[380px] rounded-full bg-[#9cc3ff] blur-[110px]"
          animate={reduceMotion ? { opacity: 0.45 } : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-[300px] top-[160px] h-[360px] w-[360px] rounded-full bg-accent blur-[120px]"
          animate={
            reduceMotion
              ? { opacity: 0.25 }
              : { opacity: onBar ? [0.15, 0.25, 0.15] : [0.3, 0.42, 0.3], scale: [1, 1.1, 1] }
          }
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <AnimatePresence mode="wait" initial={false}>
          {onBar ? <PromptBar key="bar" typed={typed} phase={shownPhase} /> : <ChatCard key="card" phase={shownPhase} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
