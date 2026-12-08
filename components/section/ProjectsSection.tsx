import { getProjectsData } from "@/lib/data";
import { containerVariants, itemVariants } from "@/lib/lib";
import * as motion from "motion/react-client";
import { StickyHeader } from "../ui/StickyHeader";
import { ProjectCard } from "../ui/ProjectCard";

export function ProjectsSection() {
  const projects = getProjectsData();
  return (
    <motion.div
      className="w-full flex flex-col gap-6 px-8 py-12"
      variants={containerVariants}
    >
      <motion.div className="flex flex-col gap-8" variants={itemVariants}>
        <motion.div className="sticky top-0">
          <StickyHeader>PROJECTS</StickyHeader>
        </motion.div>
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </motion.div>
    </motion.div>
  );
}
