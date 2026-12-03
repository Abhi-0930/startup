"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SignOut } from "@phosphor-icons/react/dist/ssr/SignOut";
import { Coffee } from "@phosphor-icons/react/dist/ssr/Coffee";
import { Timer } from "@phosphor-icons/react/dist/ssr/Timer";
import { Lightning } from "@phosphor-icons/react/dist/ssr/Lightning";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 06 visual: "Customers leave before they ever buy."

  The same checkout, twice. On the old site the spinner never stops, the load timer
  climbs and customers leave. Rebuilt by Code Loom, the spinner pops into a big
  success tick in under a second. Then it loops.

  Designed on an 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;
const EASE = [0.16, 1, 0.3, 1] as const;

type Phase = "slow" | "fastLoading" | "success" | "reset";

const DURATION: Record<Phase, number> = {
  slow: 4500,
  fastLoading: 900,
  success: 2800,
  reset: 600,
};

const ORDER: Phase[] = ["slow", "fastLoading", "success", "reset"];

/** Wedge spinner, like a pie slice sweeping round a thin ring. */
function Spinner() {
  return (
    <div className="relative h-[64px] w-[64px]">
      <svg viewBox="0 0 64 64" className="absolute inset-0">
        <circle cx="32" cy="32" r="30" fill="none" stroke="#0b0d12" strokeOpacity="0.18" strokeWidth="1.5" />
      </svg>
      <motion.svg
        viewBox="0 0 64 64"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
      >
        <motion.circle
          cx="32"
          cy="32"
          r="15"
          fill="none"
          stroke="#0b0d12"
          strokeWidth="30"
          animate={{ pathLength: [0.08, 0.55, 0.08] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ rotate: -90, transformOrigin: "32px 32px" }}
        />
      </motion.svg>
    </div>
  );
}

function SuccessTick() {
  return (
    <motion.div
      key="tick"
      initial={{ scale: 0.3, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.3, opacity: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className="flex h-[150px] w-[150px] items-center justify-center rounded-full bg-ink shadow-[0_24px_60px_-20px_rgba(11,13,18,0.6)]"
    >
      <svg viewBox="0 0 48 48" className="h-[56px] w-[56px]">
        <motion.path
          d="M12 25 L20.5 33 L36 16"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
        />
      </svg>
    </motion.div>
  );
}

export default function LosingCustomers() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("slow");
  const [elapsed, setElapsed] = useState(0); // tenths of a second on the slow site

  // Advance through the phases, then loop.
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setTimeout(() => {
      const next = ORDER[(ORDER.indexOf(phase) + 1) % ORDER.length];
      if (next === "slow") setElapsed(0);
      setPhase(next);
    }, DURATION[phase]);
    return () => window.clearTimeout(id);
  }, [phase, reduceMotion]);

  // Load timer on the slow site
  useEffect(() => {
    if (reduceMotion || phase !== "slow") return;
    const id = window.setInterval(() => setElapsed((t) => t + 1), 100);
    return () => window.clearInterval(id);
  }, [phase, reduceMotion]);

  const shownPhase: Phase = reduceMotion ? "success" : phase;
  const slow = shownPhase === "slow";
  const success = shownPhase === "success";
  const seconds = (elapsed / 10).toFixed(1);
  const lost = slow ? Math.min(3, Math.floor(elapsed / 13)) : 0; // one customer leaves every ~1.3s

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-[#e8e7e3]" aria-hidden="true">
      <div
        className="absolute left-1/2 top-0"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* Status pill: old site vs rebuilt */}
        <div className="absolute left-[280px] top-[34px] -translate-x-1/2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slow ? "old" : "new"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-medium shadow-sm",
                slow ? "bg-white text-ink" : "bg-ink text-white"
              )}
            >
              <span className={cn("h-2 w-2 rounded-full", slow ? "bg-red-500" : "bg-emerald-400")} />
              {slow ? "Old site" : "Rebuilt by Code Loom"}
              <span className={cn("flex items-center gap-1 tabular-nums", slow ? "text-red-600" : "text-emerald-300")}>
                {slow ? <Timer size={15} weight="bold" /> : <Lightning size={15} weight="fill" />}
                {slow ? `${seconds}s` : "0.8s"}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Checkout card */}
        <motion.div
          className="absolute left-[90px] top-[96px] w-[380px] rounded-[30px] bg-white p-7 shadow-[0_30px_80px_-30px_rgba(11,13,18,0.35)]"
          animate={{ opacity: slow && lost >= 3 ? 0.55 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[13px] text-subtle">Checkout</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f6efe6] text-[#7a4a1d]">
              <Coffee size={22} weight="duotone" />
            </span>
            <div className="flex-1">
              <p className="text-[15px] font-medium text-ink">Filter coffee, 1 kg</p>
              <p className="text-[13px] text-muted">Qty 2</p>
            </div>
            <p className="text-[16px] font-medium text-ink">₹1,240</p>
          </div>

          {/* Spinner -> success */}
          <div className="mt-6 flex h-[190px] flex-col items-center justify-center rounded-[22px] bg-[#f4f3ef]">
            <AnimatePresence mode="wait" initial={false}>
              {success ? (
                <SuccessTick key="tick" />
              ) : (
                <motion.div
                  key="spinner"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.25 }}
                >
                  <Spinner />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative mt-5 h-[48px] overflow-hidden text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={success ? "done" : slow ? "slow" : "fast"}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                {success ? (
                  <>
                    <p className="text-[18px] font-medium text-ink">Order placed!</p>
                    <p className="text-[13px] text-muted">Payment received · ₹1,240</p>
                  </>
                ) : (
                  <>
                    <p className="text-[18px] font-medium text-ink">{slow ? "Loading checkout…" : "Placing your order…"}</p>
                    <p className="text-[13px] text-muted">{slow ? "Please don't refresh the page" : "Almost there"}</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Customers leaving (old site only) */}
        <div className="absolute right-[50px] top-[220px] w-[230px]">
          <AnimatePresence>
            {slow && lost > 0 && (
              <motion.div
                key="lost"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[0_16px_40px_-18px_rgba(11,13,18,0.35)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <SignOut size={20} weight="bold" />
                </span>
                <div>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={lost}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-[22px] font-medium leading-none tracking-tight text-red-600"
                    >
                      {lost}
                    </motion.p>
                  </AnimatePresence>
                  <p className="mt-1 text-[12px] leading-tight text-muted">
                    {lost === 1 ? "customer left" : "customers left"} without buying
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
