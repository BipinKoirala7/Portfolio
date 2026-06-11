import type { Project } from "~/types";
import ShowButton from "./ShowButton";
import { FaGithub } from "react-icons/fa6";
import { TbPointFilled } from "react-icons/tb";
import { BsArrowUpRightCircleFill } from "react-icons/bs";

type ProjectBoxT = {
  project: Project;
};

function ProjectBox(props: ProjectBoxT) {
  const { project } = props;
  return (
    <div
      key={project.id}
      className="w-fit flex flex-col justify-between gap-2 border-[1px] border-accent-1 p-3 rounded-2xl hover:bg-primary hover:border-primary cursor-pointer transition duration-300"
    >
      <div className="flex items-center justify-between">
        <p className="text-h3 font-accent">{project.title}</p>
        {project.isFinished ? (
          ""
        ) : (
          <ShowButton className="flex gap-1 items-center w-fit text-paragraph px-2 rounded-xl font-bold bg-amber-500 text-accent-1 self-end">
            <p>Ongoing</p>
          </ShowButton>
        )}
      </div>
      <p className="text-description text-paragraph">{project.timeline}</p>
      <p className="line-clamp-4 overflow-hidden  text-paragraph text-description">
        {project.description}
      </p>
      <div className="grow flex gap-1 flex-wrap">
        {project.technologies.map((t) => (
          <ShowButton className="w-fit h-fit text-small px-2 rounded-xl bg-accent-1 text-text">
            {t}
          </ShowButton>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <ShowButton className="flex gap-1 items-center w-fit text-paragraph px-2 rounded-xl font-bold bg-text text-accent-1 self-end">
          <FaGithub />
          <a href={project.codebase} target="_blank">
            Code
          </a>
        </ShowButton>
        {project.isDeployed ? (
          <ShowButton className="flex gap-1 items-center w-fit text-paragraph px-2 rounded-xl font-bold bg-green-300 text-accent-1 self-end">
            <BsArrowUpRightCircleFill className="text-green-700" />
            <a href={project.liveUrl} target="_blank">
              live
            </a>
          </ShowButton>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default ProjectBox;
