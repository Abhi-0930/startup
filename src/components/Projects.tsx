"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ui/SmartLink";
import { Container, Eyebrow, Section } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import { projectsData, type ProjectData } from "@/data/projects";

const pad = (n: number) => String(n).padStart(2, "0");

function CardBody({ project, index, total }: { project: ProjectData; index: number; total: number }) {
  const href = `/projects/${project.slug}`;
  return (
    <div className="flex h-full flex-col gap-5 p-5 sm:p-7 lg:grid lg:grid-cols-12 lg:gap-10 lg:p-10">
      {/* Text */}
      <div className="flex flex-col lg:col-span-5">
        <div className="flex items-center justify-between text-[13px] text-subtle">
          <span className="tabular-nums">
            <span className="text-ink">{pad(index + 1)}</span> / {pad(total)}
          </span>
          <span>{project.year}</span>
        </div>

        <p className="type-eyebrow mt-4 text-accent lg:mt-10">{project.category}</p>
        <h3 className="mt-2.5 font-medium tracking-[-0.035em] text-ink text-[clamp(1.5rem,2.5vw,2.4rem)] leading-[1.05] lg:mt-4">
          {project.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 max-w-md text-[15px] leading-relaxed text-muted lg:mt-5 lg:line-clamp-none lg:text-[17px]">{project.subtitle}</p>

        <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 lg:mt-auto lg:gap-4 lg:pt-6">
          {project.impact.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[12px] text-subtle">{stat.label}</dt>
              <dd className="mt-1 text-[16px] font-medium tracking-tight text-ink lg:text-[20px]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <Link
          href={href}
          className="group mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-ink py-1.5 pl-5 pr-1.5 lg:mt-8 text-[15px] font-medium text-white transition-colors hover:bg-ink-soft"
        >
          Read the case study
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={1.75} />
          </span>
        </Link>
      </div>

      {/* Image */}
      <Link
        href={href}
        aria-label={`${project.title} case study`}
        className="group relative block min-h-[140px] flex-1 overflow-hidden rounded-[16px] bg-paper ring-1 ring-line max-lg:order-first lg:col-span-7 lg:min-h-0 lg:rounded-[18px]"
      >
        <Image
          src={project.heroImage}
          alt={`${project.title}, ${project.category}`}
          fill
          sizes="(min-width: 1024px) 680px, 100vw"
          className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
        />
      </Link>
    </div>
  );
}

/** A card that pins and shrinks slightly as the next card slides over it (all screen sizes). */
function StackCard({
  project,
  index,
  total,
  progress,
}: {
  project: ProjectData;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, index === total - 1 ? 0 : 0.35]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-start pt-[76px] lg:h-screen lg:pt-24">
      <motion.article
        style={{ scale, top: `${index * 16}px` }}
        className="relative h-[calc(100svh-7rem)] max-h-[720px] w-full origin-top lg:h-[calc(100vh-9rem)] lg:max-h-[680px] overflow-hidden rounded-[24px] bg-white shadow lg:rounded-[32px]-[0_-20px_60px_-30px_rgba(11,13,18,0.25)] ring-1 ring-line"
      >
        <CardBody project={project} index={index} total={total} />
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" aria-hidden="true" />
      </motion.article>
    </div>
  );
}

export default function Projects() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const total = projectsData.length;

  return (
    <Section id="work" className="pb-0 md:pb-0">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow index="02">Selected work</Eyebrow>
            <Reveal>
              <h2 className="type-h2 mt-6">
                Words are easy.
                <br />
                <span className="text-subtle">Here&apos;s our work.</span>
              </h2>
            </Reveal>
          </div>
          <p className="type-lead md:col-span-4">A few of the things we&apos;ve built with our clients. Keep scrolling.</p>
        </div>

        {/* Stacking cards */}
        <div ref={stackRef} className="relative mt-8">
          {projectsData.map((project, index) => (
            <StackCard key={project.id} project={project} index={index} total={total} progress={scrollYProgress} />
          ))}
        </div>

      </Container>
      <div className="h-16 lg:h-24" aria-hidden="true" />
    </Section>
  );
}
