import Image from "next/image";
import { Check, Minus, Mail } from "lucide-react";
import { Container, Eyebrow, Section, Button } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import FinalCTA from "@/components/FinalCTA";

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const founders = [
  {
    name: "Abhishek",
    role: "Founder",
    image: "/about/abhi.png",
    bio: "Abhishek leads product and engineering. He's a full-stack developer who cares most about building systems that are secure, can grow with the business and actually get used.",
    linkedin: "https://www.linkedin.com/in/abhishek-j-556899276/",
    email: "abhi@codeloom.in",
  },
  {
    name: "Chandan",
    role: "Co-founder",
    image: "/about/chandan.png",
    bio: "Chandan leads our AI work. He's an AI researcher and engineer, and works on everything from AI agents and automation to machine learning and full-stack apps.",
    linkedin: "https://www.linkedin.com/in/vanjarapuchandan",
    email: "chandan@codeloom.in",
  },
];

const comparison = [
  { topic: "Timeline", us: "Most projects move in days and weeks.", them: "Long discovery phases and slow delivery." },
  { topic: "Pricing", us: "A fixed price and a clear list of what you get.", them: "Hidden costs and bills that keep growing." },
  { topic: "Communication", us: "You talk directly to the people building your product.", them: "Messages passed along through account managers." },
  { topic: "Scope", us: "One team for web, mobile, AI, ERP, cloud, security and blockchain.", them: "A separate vendor for each piece." },
  { topic: "Technology", us: "Modern tools, picked to suit your project.", them: "Old systems that are hard to change." },
];

const milestones = [
  { year: "2025", title: "Getting started", desc: "We started Code Loom to bring good design and solid engineering together under one roof." },
  { year: "2026", title: "Doing more for our clients", desc: "Alongside web and mobile, we now take on AI, automation, business systems, cloud and security work." },
];

export default function AboutPageClient() {
  return (
    <main className="flex-1 bg-surface">
      {/* Hero */}
      <section className="pt-32 md:pt-44 pb-20 md:pb-28">
        <Container>
          <div className="animate-rise">
            <p className="type-eyebrow flex items-center gap-3 text-subtle">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              About us
            </p>
            <h1 className="type-display mt-8 max-w-5xl">
              About Code Loom.
              <br />
              <span className="text-subtle">Software of every kind, built by one team.</span>
            </h1>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-12 animate-rise" style={{ animationDelay: "120ms" }}>
            <p className="type-lead md:col-span-6 md:col-start-7">
              We build all kinds of software: websites and apps, SaaS products, AI tools and automations, ERP systems,
              cloud setups, security and blockchain. Instead of juggling five different vendors, you work with one team that
              cares about getting it right.
            </p>
          </div>
        </Container>
      </section>

      {/* Story / milestones */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow index="01">Our story</Eyebrow>
              <Reveal>
                <h2 className="type-h2 mt-6">
                  Where we&apos;ve
                  <br />
                  <span className="text-subtle">come from.</span>
                </h2>
              </Reveal>
              <p className="type-lead mt-8 max-w-md">
                We&apos;ve spent a lot of time getting our process right, so projects move quickly without cutting corners.
              </p>
            </div>
            <ol className="lg:col-span-7 border-t border-line-strong">
              {milestones.map((m, i) => (
                <Reveal as="li" key={m.year} delay={i * 0.08} className="grid gap-4 border-b border-line-strong py-10 sm:grid-cols-5">
                  <p className="text-[15px] tabular-nums text-subtle">{m.year}</p>
                  <div className="sm:col-span-4">
                    <h3 className="text-[24px] font-medium tracking-[-0.02em] text-ink">{m.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-muted">{m.desc}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Comparison */}
      <Section>
        <Container>
          <div className="max-w-3xl">
            <Eyebrow index="02">Why work with us</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                How we&apos;re
                <br />
                <span className="text-subtle">different.</span>
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 md:mt-20 overflow-hidden rounded-[24px] ring-1 ring-line">
            <div className="hidden grid-cols-12 bg-paper text-[14px] md:grid">
              <div className="col-span-2 px-8 py-5 text-subtle" />
              <div className="col-span-5 px-8 py-5 font-medium text-ink">Code Loom</div>
              <div className="col-span-5 px-8 py-5 text-subtle">Traditional agency</div>
            </div>
            <ul>
              {comparison.map((row) => (
                <li key={row.topic} className="grid gap-4 border-t border-line px-6 py-7 md:grid-cols-12 md:gap-0 md:px-0 md:py-0 first:border-t-0 md:first:border-t">
                  <p className="text-[14px] text-subtle md:col-span-2 md:px-8 md:py-7">{row.topic}</p>
                  <p className="flex gap-3 text-[16px] text-ink md:col-span-5 md:px-8 md:py-7">
                    <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    <span><span className="sr-only">Code Loom: </span>{row.us}</span>
                  </p>
                  <p className="flex gap-3 text-[16px] text-muted md:col-span-5 md:px-8 md:py-7">
                    <Minus size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-subtle" aria-hidden="true" />
                    <span><span className="sr-only">Traditional agency: </span>{row.them}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Founders */}
      <Section tone="paper">
        <Container>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Eyebrow index="03">Leadership</Eyebrow>
              <Reveal>
                <h2 className="type-h2 mt-6">
                  The people behind
                  <br />
                  <span className="text-subtle">Code Loom.</span>
                </h2>
              </Reveal>
            </div>
          </div>

          <div className="mt-16 md:mt-20 grid gap-12 md:grid-cols-2 md:gap-8">
            {founders.map((founder, i) => (
              <Reveal as="article" key={founder.name} delay={i * 0.1} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
                  <Image
                    src={founder.image}
                    alt={`${founder.name}, ${founder.role} of Code Loom`}
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-8 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-[28px] font-medium tracking-[-0.03em] text-ink">{founder.name}</h3>
                    <p className="mt-1 text-[15px] text-subtle">{founder.role}</p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`mailto:${founder.email}`}
                      aria-label={`Email ${founder.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on LinkedIn`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      <LinkedinIcon />
                    </a>
                  </div>
                </div>
                <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted">{founder.bio}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Careers */}
      <Section>
        <Container>
          <div className="flex flex-col gap-8 border-y border-line-strong py-14 md:flex-row md:items-center md:justify-between">
            <div>
              <Eyebrow>Careers</Eyebrow>
              <h2 className="type-h3 mt-5 max-w-xl text-[clamp(1.75rem,3vw,2.5rem)]">
                Want to work with us? We&apos;re always happy to hear from good people.
              </h2>
            </div>
            <Button href="/career" variant="secondary">See careers</Button>
          </div>
        </Container>
      </Section>

      <FinalCTA title="Ready to get started?" accent="We'd love to hear from you." />
    </main>
  );
}
