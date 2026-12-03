import { Container, Button } from "@/components/ui/primitives";
import CapabilityRotator from "@/components/CapabilityRotator";
import { clients } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface pt-36 md:pt-52">
      {/* Fine grid texture, fading out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11,13,18,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,18,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 35%, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 35%, black 20%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full bg-accent/10 blur-[140px]"
      />

      <Container className="relative">
        <h1 className="type-display max-w-5xl text-ink animate-rise">
          Software Development
          <br />
          <span className="text-subtle">&amp; AI Company</span>
        </h1>

        <div className="mt-10 md:mt-14 animate-rise" style={{ animationDelay: "120ms" }}>
          <CapabilityRotator />
        </div>

        <div className="mt-12 md:mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <p className="type-lead max-w-xl md:col-span-6 animate-rise" style={{ animationDelay: "200ms" }}>
            Tell us what you need, and we&apos;ll design it, build it and look after it. One team for everything,
            from your first website to your ERP.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end animate-rise" style={{ animationDelay: "260ms" }}>
            <Button href="/book" size="lg">Book a 30-min call</Button>
            <Button href="/#work" variant="secondary" size="lg">View our work</Button>
          </div>
        </div>

        {/* Client strip */}
        <div className="mt-20 md:mt-28 flex flex-col gap-6 border-t border-line py-10 md:flex-row md:items-center md:gap-12">
          <p className="type-eyebrow shrink-0 text-subtle">Selected clients</p>
          <ul className="flex flex-wrap gap-x-10 gap-y-3">
            {clients.map((name) => (
              <li key={name} className="text-[17px] font-medium tracking-tight text-ink/70">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
