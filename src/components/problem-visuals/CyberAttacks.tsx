"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Icon } from "@phosphor-icons/react";
import { WarningOctagon } from "@phosphor-icons/react/dist/ssr/WarningOctagon";
import { Password } from "@phosphor-icons/react/dist/ssr/Password";
import { FileX } from "@phosphor-icons/react/dist/ssr/FileX";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 05 visual: "Cyber attacks keep getting harder to stop."

  iOS-style notifications: three security alerts drop in, newest on top. Then a
  "Code Loom Shield" notification lands, every alert flips to "Blocked" and the
  red glow calms down. The stack clears and it loops.

  Designed on an 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;

type Alert = { id: string; title: string; body: string; icon: Icon };

const alerts: Alert[] = [
  { id: "login", title: "Unusual login", body: "New device signing in from another country.", icon: WarningOctagon },
  { id: "password", title: "Brute-force attempt", body: "12 failed password attempts on admin@yourcompany.com", icon: Password },
  { id: "file", title: "Suspicious upload", body: "invoice_final.exe was uploaded to your server.", icon: FileX },
];

// step 0: empty · 1-3: alerts arrive · 4: shield arrives + alerts blocked · 5: clearing
const STEP_MS = [500, 1100, 1100, 1300, 3200, 900];

const spring = { type: "spring", stiffness: 420, damping: 30, mass: 0.8 } as const;

function Notification({
  icon: IconComponent,
  title,
  body,
  tone,
  right,
}: {
  icon: Icon;
  title: string;
  body: string;
  tone: "alert" | "blocked" | "shield";
  right: React.ReactNode;
}) {
  const dark = tone === "shield";
  return (
    <div
      className={cn(
        "flex items-center gap-5 rounded-[30px] px-6 py-5 shadow-[0_18px_50px_-24px_rgba(11,13,18,0.35)] backdrop-blur-xl transition-colors duration-500",
        dark ? "bg-ink text-white" : "bg-white/85 text-ink ring-1 ring-white"
      )}
    >
      <span
        className={cn(
          "flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[15px] transition-colors duration-500",
          tone === "alert" && "bg-gradient-to-b from-[#ff5a52] to-[#e0241b] text-white",
          tone === "blocked" && "bg-gradient-to-b from-[#34d399] to-[#059669] text-white",
          tone === "shield" && "bg-gradient-to-b from-[#ff8a3d] to-accent text-white"
        )}
      >
        {tone === "blocked" ? <CheckCircle size={30} weight="fill" /> : <IconComponent size={30} weight="fill" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-4">
          <p className="truncate text-[20px] font-semibold tracking-tight">{title}</p>
          {right}
        </div>
        <p className={cn("mt-0.5 truncate text-[17px]", dark ? "text-white/70" : "text-ink/70")}>{body}</p>
      </div>
    </div>
  );
}

export default function CyberAttacks() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEP_MS.length), STEP_MS[step]);
    return () => window.clearTimeout(id);
  }, [step, reduceMotion]);

  // Visitors who prefer less motion see the resolved state.
  const shownStep = reduceMotion ? 4 : step;
  const clearing = shownStep === 5;
  const protectedNow = shownStep === 4;
  const visibleAlerts = clearing ? [] : alerts.slice(0, Math.min(shownStep, 3));
  const showShield = protectedNow;

  // Newest on top, like iOS
  const stack = [...visibleAlerts].reverse();

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-[#eeede9]" aria-hidden="true">
      <div
        className="absolute left-1/2 top-0"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* Background glow: red while under attack, warm and calm once protected */}
        <motion.div
          className="absolute left-1/2 top-[300px] h-[460px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          animate={{
            backgroundColor: protectedNow ? "#ff5c00" : "#ff3b30",
            opacity: protectedNow ? 0.22 : visibleAlerts.length ? [0.12, 0.3, 0.12] : 0.08,
          }}
          transition={{
            backgroundColor: { duration: 0.8 },
            opacity: protectedNow || !visibleAlerts.length ? { duration: 0.8 } : { duration: 1.4, repeat: Infinity },
          }}
        />

        <div className="absolute left-[80px] top-[48px] w-[640px]">
          <AnimatePresence initial={false}>
            {showShield && (
              <motion.div
                key="shield"
                layout
                initial={{ opacity: 0, y: -50, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.96 }}
                transition={spring}
                className="mb-4"
              >
                <Notification
                  icon={ShieldCheck}
                  tone="shield"
                  title="Code Loom Shield"
                  body="3 threats blocked. Your data is safe."
                  right={<span className="shrink-0 text-[16px] text-white/50">now</span>}
                />
              </motion.div>
            )}

            {stack.map((alert, i) => (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: -50, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: protectedNow ? 0.97 : 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.95, transition: { duration: 0.35, delay: i * 0.05 } }}
                transition={spring}
                className="mb-4"
              >
                <Notification
                  icon={alert.icon}
                  tone={protectedNow ? "blocked" : "alert"}
                  title={alert.title}
                  body={alert.body}
                  right={
                    protectedNow ? (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.25 + i * 0.12, duration: 0.3 }}
                        className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-[14px] font-medium text-emerald-700"
                      >
                        Blocked
                      </motion.span>
                    ) : (
                      <span className="shrink-0 text-[16px] text-ink/40">now</span>
                    )
                  }
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
