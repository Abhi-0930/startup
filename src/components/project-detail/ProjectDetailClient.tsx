import ProjectHero from "./ProjectHero";
import ProjectOverview from "./ProjectOverview";
import ProjectShowcase from "./ProjectShowcase";
import ProjectFooter from "./ProjectFooter";
import { ProjectData } from "@/data/projects";

export default function ProjectDetailClient({ project }: { project: ProjectData }) {
  return (
    <main className="flex-1 bg-surface">
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectShowcase project={project} />
      <ProjectFooter currentId={project.id} />
    </main>
  );
}
