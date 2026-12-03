import { ProjectData } from "@/data/projects";
import { Container, Eyebrow } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";

export default function ProjectOverview({ project }: { project: ProjectData }) {
  return (
    <section className="py-24 md:py-36">
      <Container>
        {/* Impact */}
        <dl className="grid grid-cols-1 border-y border-line-strong sm:grid-cols-3">
          {project.impact.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className="border-b border-line py-10 last:border-b-0 sm:border-b-0 sm:border-r sm:px-10 sm:first:pl-0 sm:last:border-r-0"
            >
              <dt className="text-[14px] text-muted">{stat.label}</dt>
              <dd className="mt-3 font-medium tracking-[-0.04em] text-ink text-[clamp(2rem,3vw,2.75rem)] leading-none">
                {stat.value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <div className="mt-24 md:mt-32 grid gap-16 lg:grid-cols-12">
          {/* Narrative */}
          <div className="space-y-20 lg:col-span-7">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <p className="mt-6 font-medium tracking-[-0.025em] text-ink leading-[1.3] text-[clamp(1.2rem,1.6vw,1.45rem)]">
                {project.description}
              </p>
            </Reveal>

            <div className="grid gap-14 sm:grid-cols-2">
              <Reveal>
                <h2 className="type-eyebrow text-subtle">The challenge</h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-muted">{project.challenge}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="type-eyebrow text-subtle">Our approach</h2>
                <p className="mt-5 text-[16px] leading-[1.75] text-muted">{project.solution}</p>
              </Reveal>
            </div>
          </div>

          {/* Facts */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28 divide-y divide-line border-y border-line">
              <Fact label="Project">{project.title}</Fact>
              <Fact label="Year">{project.year}</Fact>
              <Fact label="Services">
                <ul className="flex flex-wrap gap-2">
                  {project.services.map((s) => (
                    <li key={s} className="rounded-full bg-paper px-3 py-1 text-[13px] text-ink">{s}</li>
                  ))}
                </ul>
              </Fact>
              <Fact label="Stack">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t.name} className="rounded-full border border-line-strong px-3 py-1 text-[13px] text-ink">{t.name}</li>
                  ))}
                </ul>
              </Fact>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-6">
      <p className="text-[14px] text-subtle">{label}</p>
      <div className="col-span-2 text-[15px] text-ink">{children}</div>
    </div>
  );
}
