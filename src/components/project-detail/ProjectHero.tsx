"use client";

import { useRef } from "react";
import Link from "@/components/ui/SmartLink";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Container, Button } from "@/components/ui/primitives";
import ScreenFrame from "@/components/ui/ScreenFrame";
import { ProjectData } from "@/data/projects";

export default function ProjectHero({ project }: { project: ProjectData }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "start 15%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  const primaryLink = project.userLink || project.liveLink;

  return (
    <section className="relative overflow-hidden pt-32 md:pt-44">
      <Container>
        <nav aria-label="Breadcrumb" className="animate-rise">
          <Link href="/#work" className="group inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink transition-colors">
            <ArrowLeft size={15} strokeWidth={1.75} className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            All work
          </Link>
        </nav>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 animate-rise" style={{ animationDelay: "80ms" }}>
            <p className="type-eyebrow flex items-center gap-3 text-subtle">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-ink">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </p>
            <h1 className="type-display mt-6">{project.title}</h1>
            <p className="type-lead mt-6 max-w-2xl">{project.subtitle}</p>
          </div>

          {primaryLink && (
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end animate-rise" style={{ animationDelay: "160ms" }}>
              <Button href={primaryLink} external>
                {project.adminLink ? project.userLinkLabel || "Visit site" : "Visit site"}
              </Button>
              {project.adminLink && (
                <Button href={project.adminLink} external variant="secondary">
                  {project.adminLinkLabel || "Admin panel"}
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>

      <div ref={frameRef} className="mx-auto mt-16 md:mt-24 w-full max-w-[1400px] px-5 sm:px-8">
        <motion.div style={{ scale }} className="origin-top">
          <ScreenFrame
            src={project.heroImage}
            alt={`${project.title}, main screen`}
            sizes="(min-width: 1400px) 1340px, 100vw"
            priority
            aspect="aspect-[16/10] md:aspect-[16/9]"
            label={primaryLink?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          />
        </motion.div>
      </div>
    </section>
  );
}
