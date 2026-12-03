"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/primitives";

const takeaways = [
  { title: "A rough plan", desc: "A high-level plan for launching or growing your product." },
  { title: "Tech stack review", desc: "Honest feedback on the tools you're using or thinking of using." },
  { title: "Timeline estimate", desc: "A realistic idea of how long it will take to build." },
];

const prerequisites = [
  "A clear idea of the problem you're solving.",
  "Who it's for, and what they need.",
  "Anything that's slowing you down right now.",
];

export default function BookPageClient() {
  const router = useRouter();
  const [isBooked, setIsBooked] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("on", {
        action: "bookingSuccessful",
        callback: () => setIsBooked(true),
      });
    })();
  }, []);

  useEffect(() => {
    if (!isBooked) return;
    if (countdown === 0) {
      router.push("/");
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [isBooked, countdown, router]);

  if (isBooked) {
    return (
      <main className="flex flex-1 items-center justify-center bg-surface px-5 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="w-full max-w-md text-center"
        >
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ink text-white">
            <Check size={28} strokeWidth={2} aria-hidden="true" />
          </span>
          <h1 className="type-h2 mt-8">Booking confirmed.</h1>
          <p className="type-lead mt-4">We&apos;ve sent the details to your email. Talk soon.</p>
          <p className="mt-10 text-[14px] text-subtle">Returning to the homepage in {countdown}s…</p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-paper">
      <section className="pt-32 md:pt-44 pb-24 md:pb-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end animate-rise">
            <div className="lg:col-span-7">
              <p className="type-eyebrow flex items-center gap-3 text-subtle">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Free strategy session
              </p>
              <h1 className="type-display mt-8 text-[clamp(2.3rem,4.2vw,3.75rem)]">
                Book your
                <br />
                <span className="text-subtle">30-minute call.</span>
              </h1>
            </div>
            <p className="type-lead lg:col-span-5">
              A free 30-minute call to talk through your idea and work out the best way to build it.
            </p>
          </div>

          <div className="mt-16 md:mt-20 grid gap-10 lg:grid-cols-12">
            <aside className="space-y-12 lg:col-span-4">
              <div>
                <h2 className="type-eyebrow text-subtle">What you&apos;ll leave with</h2>
                <ul className="mt-5 border-t border-line-strong">
                  {takeaways.map((item) => (
                    <li key={item.title} className="border-b border-line-strong py-5">
                      <p className="text-[16px] font-medium text-ink">{item.title}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="type-eyebrow text-subtle">Helpful to bring</h2>
                <ul className="mt-5 space-y-3">
                  {prerequisites.map((text) => (
                    <li key={text} className="flex gap-3 text-[14px] leading-relaxed text-muted">
                      <Check size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-[28px] bg-white p-2 ring-1 ring-line">
                <Cal
                  namespace="30min"
                  calLink="abhishek-d7y31n/30min"
                  style={{ width: "100%", height: "100%", minHeight: "650px" }}
                  config={{ layout: "month_view", theme: "light" }}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
