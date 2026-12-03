import Link from "@/components/ui/SmartLink";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Container, Eyebrow } from "@/components/ui/primitives";
import FinalCTA from "@/components/FinalCTA";

export default function ProjectFooter({ currentId }: { currentId: string }) {
  const currentIndex = projectsData.findIndex((p) => p.id === currentId);
  const next = projectsData[(currentIndex + 1) % projectsData.length];
  const others = projectsData.filter((p) => p.id !== currentId && p.id !== next.id);

  return (
    <>
      {/* Next case study */}
      <section className="py-20 md:py-28">
        <Container>
          <Eyebrow>Next case study</Eyebrow>
          <Link href={`/projects/${next.slug}`} className="group mt-8 block">
            <div className="flex items-end justify-between gap-6 border-b border-line-strong pb-8">
              <h2 className="type-h2 transition-colors group-hover:text-ink/70">{next.title}</h2>
              <span
                aria-hidden="true"
                className="mb-1 flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45"
              >
                <ArrowUpRight size={22} strokeWidth={1.5} />
              </span>
            </div>
            <p className="mt-6 text-[15px] text-muted">{next.category} · {next.year}</p>
          </Link>

          {others.length > 0 && (
            <div className="mt-20 grid gap-6 md:grid-cols-2">
              {others.map((project) => (
                <Link key={project.id} href={`/projects/${project.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-paper ring-1 ring-line">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-[20px] font-medium tracking-tight text-ink">{project.title}</h3>
                      <p className="mt-1 text-[14px] text-muted">{project.category}</p>
                    </div>
                    <ArrowUpRight size={20} strokeWidth={1.5} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </section>

      <FinalCTA title="Want something like this?" accent="Tell us what you're building." />
    </>
  );
}
