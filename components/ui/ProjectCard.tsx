import { Project } from "@/lib/types";
import * as motion from "motion/react-client";
import { containerVariants, itemVariants } from "@/lib/lib";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div className="flex flex-col gap-6" variants={containerVariants}>
      <motion.div className="text-2xl font-bold" variants={itemVariants}>
        {project.title}
      </motion.div>
      <motion.p className="text-lg text-foreground/75" variants={itemVariants}>
        {project.description}
      </motion.p>
      <motion.div className="flex flex-wrap gap-3" variants={containerVariants}>
        {project.technologies.map((tech, index) => (
          <motion.div
            key={index}
            className="bg-primary/10 text-primary/75 px-3 py-1 rounded-full bg-accent/10 text-accent/90"
            variants={itemVariants}
          >
            {tech}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
