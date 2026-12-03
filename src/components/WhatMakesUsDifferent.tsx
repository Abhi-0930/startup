import type { Icon } from "@phosphor-icons/react";
import { RocketLaunch } from "@phosphor-icons/react/dist/ssr/RocketLaunch";
import { UsersThree } from "@phosphor-icons/react/dist/ssr/UsersThree";
import { Kanban } from "@phosphor-icons/react/dist/ssr/Kanban";
import { ChartLineUp } from "@phosphor-icons/react/dist/ssr/ChartLineUp";
import { Receipt } from "@phosphor-icons/react/dist/ssr/Receipt";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { Container, Eyebrow, Section, TextLink } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function IconBadge({ icon: IconComponent }: { icon: Icon }) {
  return (
    <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-white/[0.12] to-white/[0.03] ring-1 ring-white/15">
      <IconComponent size={28} weight="duotone" className="text-accent" aria-hidden="true" />
    </span>
  );
}

function Card({
  className,
  delay = 0,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[24px] bg-white/[0.035] p-8 ring-1 ring-white/10 transition-colors duration-500 hover:bg-white/[0.06] md:p-9",
        className
      )}
    >
      {children}
    </Reveal>
  );
}

function CardText({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h3 className="mt-8 text-[21px] font-medium tracking-[-0.02em] text-white">{title}</h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/55">{description}</p>
    </>
  );
}

const launchPhases = ["Plan", "Design", "Build", "Launch"];

export default function WhatMakesUsDifferent() {
  return (
    <Section id="difference" tone="dark" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/20 blur-[160px]"
      />
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="04" tone="dark">The difference</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6 text-white">
                Why people
                <br />
                <span className="text-white/40">work with us.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:flex md:justify-end">
            <TextLink href="/about" tone="dark">More about us</TextLink>
          </div>
        </div>

        <div className="mt-16 md:mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Launch in 30 days (wide) */}
          <Card className="md:col-span-2">
            <div className="flex items-start justify-between gap-6">
              <IconBadge icon={RocketLaunch} />
              <p className="text-right font-medium leading-none tracking-[-0.04em] text-white text-[clamp(2.1rem,3.2vw,2.75rem)]">
                30 <span className="text-white/40">days</span>
              </p>
            </div>
            <CardText
              title="Launch in about a month"
              description="Most MVPs go live in around 30 days. No waiting six months to see something real."
            />
            <div className="mt-auto pt-10" aria-hidden="true">
              <div className="grid grid-cols-4 gap-2">
                {launchPhases.map((phase, i) => (
                  <div key={phase}>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full w-full rounded-full bg-accent"
                        style={{ opacity: 0.35 + i * 0.2 }}
                      />
                    </div>
                    <p className="mt-2 text-[12px] text-white/45">{phase}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card delay={0.06}>
            <IconBadge icon={UsersThree} />
            <CardText
              title="Expert in-house team"
              description="We don't outsource. The people you talk to are the people building your product."
            />
          </Card>

          <Card delay={0.12}>
            <IconBadge icon={Kanban} />
            <CardText
              title="Your own project portal"
              description="Check progress, see what's been done and raise requests whenever you like."
            />
          </Card>

          <Card>
            <IconBadge icon={ChartLineUp} />
            <CardText
              title="Built to handle growth"
              description="We use tools like Redis and Kafka where they make sense, so your app stays quick as more people use it."
            />
          </Card>

          <Card delay={0.06}>
            <IconBadge icon={Receipt} />
            <CardText
              title="Fixed, fair pricing"
              description="You get a fixed quote before we start. No hidden fees and no surprise invoices."
            />
          </Card>

          {/* 3 months maintenance (wide) */}
          <Card delay={0.12} className="md:col-span-2">
            <div className="flex items-start justify-between gap-6">
              <IconBadge icon={ShieldCheck} />
              <p className="text-right font-medium leading-none tracking-[-0.04em] text-white text-[clamp(2.1rem,3.2vw,2.75rem)]">
                3 <span className="text-white/40">months</span>
              </p>
            </div>
            <CardText
              title="Free maintenance after launch"
              description="We don't disappear once it's live. Fixes and updates are on us for the first three months."
            />
            <div className="mt-auto grid grid-cols-3 gap-2 pt-10" aria-hidden="true">
              {["Month 1", "Month 2", "Month 3"].map((m) => (
                <div key={m} className="rounded-xl bg-white/[0.05] px-4 py-3 ring-1 ring-white/10">
                  <p className="text-[12px] text-white/45">{m}</p>
                  <p className="mt-1 text-[14px] text-white/85">Included</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
