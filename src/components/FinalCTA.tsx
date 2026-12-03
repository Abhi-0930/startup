import { Container, Button } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

/** Closing call-to-action band, shared by the homepage, about page and case studies. */
export default function FinalCTA({
  title = "Got a project in mind?",
  accent = "Let's talk about it.",
}: {
  title?: string;
  accent?: string;
}) {
  return (
    <section className="bg-surface pb-24 md:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] md:rounded-[40px] bg-ink px-7 py-16 sm:px-12 md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-24 h-[480px] w-[480px] rounded-full bg-accent/25 blur-[150px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "linear-gradient(to left, black, transparent 70%)",
              WebkitMaskImage: "linear-gradient(to left, black, transparent 70%)",
            }}
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-8">
              <h2 className="font-medium tracking-[-0.045em] leading-[0.98] text-white text-[clamp(2.1rem,4.2vw,3.75rem)]">
                {title}
                <br />
                <span className="text-white/40">{accent}</span>
              </h2>
            </Reveal>
            <div className="flex flex-col gap-6 lg:col-span-4 lg:items-end">
              <Button href="/book" variant="inverse" size="lg">Book a 30-min call</Button>
              <a href={`mailto:${siteConfig.email}`} className="text-[15px] text-white/60 transition-colors hover:text-white">
                or write to {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
