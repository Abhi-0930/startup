"use client";

import React, { useEffect, useState } from "react";
import Link from "@/components/ui/SmartLink";
import Image from "next/image";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { capabilities, navLinks, siteConfig } from "@/data/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), 5000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website_url: honeypot }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 pt-20 md:pt-28 pb-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Code Loom home" className="inline-block">
              <Image src="/brand/logo-on-dark.png" alt="Code Loom" width={1024} height={261} className="h-8 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/55">
              We&apos;re a software company in {siteConfig.location}. We build websites, apps, AI tools, automations, ERP systems and pretty much anything else you need.
            </p>

            <div className="mt-12 max-w-md">
              <h2 className="text-[15px] font-medium">Our newsletter</h2>
              <p className="mt-2 text-[14px] text-white/50">
                Now and then we share what we&apos;re learning about building software and AI. No spam.
              </p>

              <form onSubmit={handleSubscribe} className="relative mt-5">
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={status === "success" ? "You're subscribed." : "you@company.com"}
                  disabled={status === "loading" || status === "success"}
                  className="h-14 w-full rounded-full border border-white/15 bg-white/[0.04] pl-6 pr-16 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-white/50 disabled:opacity-70"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  disabled={status === "loading" || status === "success"}
                  className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-paper disabled:opacity-80"
                >
                  {status === "loading" ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : status === "success" ? (
                    <Check size={18} strokeWidth={2.5} />
                  ) : (
                    <ArrowRight size={18} />
                  )}
                </button>
              </form>
              <p role="status" aria-live="polite" className="mt-3 min-h-5 pl-6 text-[13px]">
                {status === "error" && <span className="text-accent">{errorMessage}</span>}
                {status === "success" && <span className="text-white/60">Thanks! Check your inbox.</span>}
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <FooterColumn title="Studio">
              {navLinks.map((l) => (
                <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
              ))}
              <FooterLink href="/book">Book a call</FooterLink>
            </FooterColumn>

            <FooterColumn title="Services">
              {capabilities.map((c) => (
                <FooterLink key={c.id} href="/#services">{c.title}</FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Connect">
              <FooterLink href={`mailto:${siteConfig.email}`} external>{siteConfig.email}</FooterLink>
              <FooterLink href={siteConfig.whatsapp} external>WhatsApp</FooterLink>
              {siteConfig.socials.map((s) => (
                <FooterLink key={s.href} href={s.href} external>{s.label}</FooterLink>
              ))}
            </FooterColumn>
          </div>
        </div>

        {/* Wordmark */}
        <div className="mt-24 md:mt-32 select-none overflow-hidden" aria-hidden="true">
          <p className="whitespace-nowrap text-center font-medium leading-[0.8] tracking-[-0.06em] text-white/[0.06] text-[19vw] lg:text-[15.5rem]">
            Code Loom
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} Code Loom. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="type-eyebrow text-white/40">{title}</h2>
      <ul className="mt-6 space-y-3.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const className = "text-[15px] text-white/75 transition-colors hover:text-white break-all sm:break-normal";
  return (
    <li>
      {external ? (
        <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>{children}</Link>
      )}
    </li>
  );
}
