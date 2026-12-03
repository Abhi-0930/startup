"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container, Eyebrow, Section, TextLink } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { faqs, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="07">FAQ</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                Common
                <br />
                <span className="text-subtle">questions.</span>
              </h2>
            </Reveal>
            <p className="type-lead mt-8 max-w-sm">
              Can&apos;t find what you&apos;re looking for? Write to us at{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {siteConfig.email}
              </a>
              .
            </p>
            <div className="mt-8">
              <TextLink href="/book">Or book a free 30-min call</TextLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="border-t border-line-strong">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                const id = `faq-${i}`;
                return (
                  <li key={faq.question} className="border-b border-line-strong">
                    <h3>
                      <button
                        type="button"
                        id={`${id}-button`}
                        aria-expanded={isOpen}
                        aria-controls={`${id}-panel`}
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="flex w-full items-start justify-between gap-6 py-7 text-left"
                      >
                        <span className="text-[19px] md:text-[21px] font-medium tracking-[-0.02em] text-ink">{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                            isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-line-strong text-ink"
                          )}
                        >
                          <Plus size={16} strokeWidth={1.75} />
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`${id}-panel`}
                          role="region"
                          aria-labelledby={`${id}-button`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-8 pr-14 text-[16px] leading-relaxed text-muted">{faq.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
