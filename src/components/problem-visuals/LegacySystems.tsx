"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowsLeftRight } from "@phosphor-icons/react/dist/ssr/ArrowsLeftRight";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { HourglassMedium } from "@phosphor-icons/react/dist/ssr/HourglassMedium";
import { XCircle } from "@phosphor-icons/react/dist/ssr/XCircle";
import { TrendUp } from "@phosphor-icons/react/dist/ssr/TrendUp";
import { cn } from "@/lib/utils";
import { useStageScale } from "./useStageScale";

/*
  Problem 04 visual: "Old systems are holding you back."

  Before/after slider. The same order-management screen, as an old Windows-era
  program (before) and as the modern app we'd rebuild it into (after). A divider
  sweeps back and forth revealing one over the other.

  Designed on an 800 x 600 stage and scaled to cover the panel.
*/

const STAGE_W = 800;
const STAGE_H = 600;
const WIN = { left: 40, top: 48, width: 720, height: 512 };

/* --------------------------- BEFORE: legacy app --------------------------- */

const bevelOut = "shadow-[inset_-1px_-1px_0_#404040,inset_1px_1px_0_#ffffff,inset_-2px_-2px_0_#808080,inset_2px_2px_0_#dfdfdf]";
const bevelIn = "shadow-[inset_1px_1px_0_#808080,inset_-1px_-1px_0_#ffffff,inset_2px_2px_0_#404040,inset_-2px_-2px_0_#dfdfdf]";

const legacyRows = [
  ["00041872", "RAVI TRDRS", "12400.00", "P", "03/11/09"],
  ["00041873", "SUNITA FDS", "08750.50", "P", "03/11/09"],
  ["00041874", "KIRAN BKRY", "03200.00", "H", "03/11/09"],
  ["00041875", "ANAND STRS", "15990.00", "P", "04/11/09"],
  ["00041876", "MEERA TXTL", "06420.75", "C", "04/11/09"],
  ["00041877", "GOPAL AGNC", "11100.00", "P", "04/11/09"],
  ["00041878", "LATA MART ", "02875.25", "H", "05/11/09"],
  ["00041879", "VIJAY ELEC", "21450.00", "P", "05/11/09"],
];

function LegacyApp() {
  return (
    <div className="absolute inset-0 bg-[#008080]" style={{ fontFamily: "Tahoma, 'MS Sans Serif', Verdana, sans-serif" }}>
      <span className={cn("absolute left-[40px] top-[12px] bg-[#c0c0c0] px-2.5 py-1 text-[12px] font-bold text-black", bevelOut)}>
        BEFORE · Old system
      </span>

      <div
        className={cn("absolute flex flex-col bg-[#c0c0c0] p-[3px]", bevelOut)}
        style={{ left: WIN.left, top: WIN.top, width: WIN.width, height: WIN.height }}
      >
        {/* Title bar */}
        <div className="flex h-[24px] items-center justify-between bg-gradient-to-r from-[#000080] to-[#1084d0] px-2">
          <span className="text-[12px] font-bold text-white">ORDERS.EXE - Order Management v3.2 (Not Responding)</span>
          <span className="flex gap-[2px]">
            {["_", "□", "×"].map((c) => (
              <span key={c} className={cn("flex h-[16px] w-[18px] items-center justify-center bg-[#c0c0c0] text-[11px] font-bold leading-none text-black", bevelOut)}>
                {c}
              </span>
            ))}
          </span>
        </div>

        {/* Menu */}
        <div className="flex gap-4 px-2 py-1 text-[12px] text-black">
          {["File", "Edit", "View", "Records", "Reports", "Help"].map((m) => (
            <span key={m}>
              <u>{m[0]}</u>
              {m.slice(1)}
            </span>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex gap-[3px] border-y border-[#808080] px-1.5 py-1.5">
          {Array.from({ length: 11 }).map((_, i) => (
            <span key={i} className={cn("h-[22px] w-[24px] bg-[#c0c0c0]", bevelOut, i === 4 && "ml-2")} />
          ))}
        </div>

        {/* Table */}
        <div className={cn("relative m-1.5 flex-1 overflow-hidden bg-white", bevelIn)}>
          <div className="grid grid-cols-[1.1fr_1.4fr_1.2fr_0.6fr_1fr] p-[2px]">
            {["ORD_ID", "CUST_NM", "AMT", "STAT", "UPD_DT"].map((h) => (
              <span key={h} className={cn("bg-[#c0c0c0] px-1.5 py-[3px] text-[11px] font-bold text-black", bevelOut)}>
                {h}
              </span>
            ))}
            {legacyRows.map((row, ri) =>
              row.map((cell, ci) => (
                <span
                  key={`${ri}-${ci}`}
                  className={cn(
                    "px-1.5 py-[5px] font-mono text-[12px]",
                    ri === 2 ? "bg-[#000080] text-white" : "text-black"
                  )}
                >
                  {cell}
                </span>
              ))
            )}
          </div>

          {/* Error dialog */}
          <div className={cn("absolute left-[180px] top-[120px] w-[340px] bg-[#c0c0c0] p-[3px]", bevelOut)}>
            <div className="flex h-[22px] items-center bg-gradient-to-r from-[#000080] to-[#1084d0] px-2 text-[12px] font-bold text-white">
              ORDERS.EXE
            </div>
            <div className="flex items-start gap-3 px-4 py-4 text-[12px] text-black">
              <XCircle size={32} weight="fill" className="shrink-0 text-[#d40000]" />
              <p>
                Run-time error &apos;429&apos;:
                <br />
                ActiveX component can&apos;t create object.
              </p>
            </div>
            <div className="flex justify-center pb-3">
              <span className={cn("bg-[#c0c0c0] px-6 py-1 text-[12px] text-black", bevelOut)}>OK</span>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex gap-[3px] px-1 pb-[2px] text-[11px] text-black">
          <span className={cn("px-2 py-[3px]", bevelIn)}>Record 3 of 8,342</span>
          <span className={cn("flex flex-1 items-center gap-1.5 px-2 py-[3px]", bevelIn)}>
            <HourglassMedium size={13} weight="fill" />
            Connecting to server... (timeout)
          </span>
          <span className={cn("px-2 py-[3px]", bevelIn)}>NUM</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- AFTER: modern app ---------------------------- */

const modernRows = [
  { id: "#41872", customer: "Ravi Traders", amount: "₹12,400", status: "Paid" },
  { id: "#41873", customer: "Sunita Foods", amount: "₹8,750", status: "Shipped" },
  { id: "#41874", customer: "Kiran Bakery", amount: "₹3,200", status: "Packed" },
  { id: "#41875", customer: "Anand Stores", amount: "₹15,990", status: "Paid" },
  { id: "#41876", customer: "Meera Textiles", amount: "₹6,420", status: "Shipped" },
];

const statusStyle: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700",
  Shipped: "bg-sky-50 text-sky-700",
  Packed: "bg-orange-50 text-orange-700",
};

function ModernApp() {
  return (
    <div className="absolute inset-0 bg-[#f2f1ee]">
      <div className="absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-accent/20 blur-[110px]" />
      <span className="absolute right-[40px] top-[12px] rounded-full bg-ink px-3 py-1 text-[12px] font-medium text-white">
        AFTER · Rebuilt by Code Loom
      </span>

      <div
        className="absolute flex flex-col overflow-hidden rounded-[18px] bg-white p-6 shadow-[0_30px_70px_-30px_rgba(11,13,18,0.35)] ring-1 ring-line"
        style={{ left: WIN.left, top: WIN.top, width: WIN.width, height: WIN.height }}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 rounded-lg bg-ink" />
            <span className="text-[20px] font-medium tracking-tight text-ink">Orders</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-[200px] items-center gap-2 rounded-full bg-paper px-3.5 text-[13px] text-subtle">
              <MagnifyingGlass size={15} />
              Search orders
            </span>
            <span className="h-9 w-9 rounded-full bg-gradient-to-br from-orange-200 to-accent" />
          </div>
        </div>

        {/* KPIs */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Orders today", value: "148", note: "+12%" },
            { label: "Revenue", value: "₹2.4L", note: "+8%" },
            { label: "Avg dispatch", value: "2 min", note: "Live" },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl bg-paper p-4">
              <p className="text-[12px] text-muted">{k.label}</p>
              <div className="mt-1.5 flex items-end justify-between">
                <p className="text-[26px] font-medium leading-none tracking-[-0.04em] text-ink">{k.value}</p>
                <span className="flex items-center gap-1 text-[12px] font-medium text-emerald-600">
                  <TrendUp size={13} weight="bold" />
                  {k.note}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="mt-5 flex-1">
          <div className="grid grid-cols-[1fr_1.6fr_1fr_0.9fr] border-b border-line pb-2 text-[12px] text-subtle">
            <span>Order</span>
            <span>Customer</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          {modernRows.map((r) => (
            <div key={r.id} className="grid grid-cols-[1fr_1.6fr_1fr_0.9fr] items-center border-b border-line py-[11px] text-[14px]">
              <span className="text-muted">{r.id}</span>
              <span className="font-medium text-ink">{r.customer}</span>
              <span className="text-ink">{r.amount}</span>
              <span>
                <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-medium", statusStyle[r.status])}>{r.status}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- Slider --------------------------------- */

export default function LegacySystems() {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(frameRef, STAGE_W, STAGE_H);
  const reduceMotion = useReducedMotion();

  // Divider position in % from the left. Old system shows to the left of it.
  const pos = useMotionValue(reduceMotion ? 50 : 86);
  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(pos, (v) => `${v}%`);

  useEffect(() => {
    if (reduceMotion) {
      pos.set(50);
      return;
    }
    const controls = animate(pos, [86, 14, 14, 86, 86], {
      duration: 9,
      times: [0, 0.38, 0.55, 0.92, 1],
      ease: "easeInOut",
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [pos, reduceMotion]);

  return (
    <div ref={frameRef} className="relative h-full w-full overflow-hidden bg-[#f2f1ee]" aria-hidden="true">
      <div
        className="absolute left-1/2 top-0"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translateX(-50%) scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        {/* After underneath, before on top (clipped to the left of the divider) */}
        <ModernApp />
        <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }}>
          <LegacyApp />
        </motion.div>

        {/* Divider + handle */}
        <motion.div className="absolute bottom-0 top-0 z-10 w-0" style={{ left }}>
          <span className="absolute inset-y-0 -left-px w-[2px] bg-white shadow-[0_0_0_1px_rgba(11,13,18,0.12),0_0_24px_rgba(11,13,18,0.25)]" />
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_30px_-8px_rgba(11,13,18,0.45)] ring-1 ring-line">
            <ArrowsLeftRight size={20} weight="bold" />
          </span>
        </motion.div>
      </div>
    </div>
  );
}
