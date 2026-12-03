import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Container } from "@/components/ui/primitives";
import { siteConfig } from "@/data/site";

const nextSteps = [
  { title: "We reply within 24 hours", desc: "A real person on our team reads every message." },
  { title: "A free 30-minute call", desc: "We talk through your goals, budget and timeline." },
  { title: "A clear, fixed quote", desc: "Scope, timeline and price, all agreed before we start." },
];

export default function ContactPageClient() {
  return (
    <main className="flex-1 bg-paper">
      <section className="pt-32 md:pt-44 pb-24 md:pb-32">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32 animate-rise">
                <p className="type-eyebrow flex items-center gap-3 text-subtle">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Contact
                </p>
                <h1 className="type-display mt-8 text-[clamp(2.3rem,4.2vw,3.75rem)]">
                  Contact Code Loom.
                  <br />
                  <span className="text-subtle">Let&apos;s talk.</span>
                </h1>
                <p className="type-lead mt-8 max-w-md">
                  Have a project in mind? Tell us a little about it and we&apos;ll get back to you with next steps.
                </p>

                <ol className="mt-12 border-t border-line-strong">
                  {nextSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-5 border-b border-line-strong py-5">
                      <span className="pt-0.5 text-[13px] tabular-nums text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block text-[16px] font-medium text-ink">{step.title}</span>
                        <span className="mt-1 block text-[14px] text-muted">{step.desc}</span>
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 space-y-3">
                  <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-2 text-[17px] font-medium text-ink">
                    {siteConfig.email}
                    <ArrowUpRight size={16} strokeWidth={1.75} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-[15px] text-muted hover:text-ink">
                    Message us on WhatsApp
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 animate-rise" style={{ animationDelay: "120ms" }}>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
