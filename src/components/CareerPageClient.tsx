import { Container, Button, TextLink } from "@/components/ui/primitives";
import { siteConfig } from "@/data/site";

const values = [
  { title: "Good work over more work", desc: "We'd rather do a few projects really well than rush through lots of them." },
  { title: "Real ownership", desc: "Everyone talks to clients and has a say in how things get built." },
  { title: "Always learning", desc: "AI, cloud, security, new frameworks. There's always something new to pick up." },
];

export default function CareerPageClient() {
  return (
    <main className="flex-1 bg-surface">
      <section className="pt-32 md:pt-44 pb-24 md:pb-36">
        <Container>
          <div className="animate-rise">
            <p className="type-eyebrow flex items-center gap-3 text-subtle">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Careers
            </p>
            <h1 className="type-display mt-8 max-w-4xl">
              Careers at Code Loom.
              <br />
              <span className="text-subtle">Come build with us.</span>
            </h1>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12 animate-rise" style={{ animationDelay: "120ms" }}>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[13px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-subtle" aria-hidden="true" />
                No open roles right now
              </p>
              <p className="type-lead mt-6">
                We&apos;re not hiring for any specific roles right now, but we always like meeting talented engineers and
                designers.
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">
                If you think you&apos;d be a good fit, don&apos;t wait for a job post. Send us a note and show us something
                you&apos;ve built.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Button href={`mailto:${siteConfig.email}?subject=Job%20application%20for%20Code%20Loom`} external>
                  Send an application
                </Button>
                <TextLink href="/contact">Just want to chat?</TextLink>
              </div>
            </div>
          </div>

          <ul className="mt-24 md:mt-32 grid border-t border-line-strong md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="border-b border-line-strong py-10 md:border-b-0 md:border-r md:px-10 md:first:pl-0 md:last:border-r-0">
                <p className="text-[13px] tabular-nums text-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-6 text-[22px] font-medium tracking-[-0.02em] text-ink">{v.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.desc}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
