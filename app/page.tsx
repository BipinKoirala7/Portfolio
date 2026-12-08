import { AboutSection } from "@/components/section/AboutSection";
import { InfoTab } from "@/components/section/InfoTab";
import { ProjectsSection } from "@/components/section/ProjectsSection";
import { Reveal } from "@/components/Reveal";

export default function Page() {
  return (
    <Reveal className="w-screen h-screen flex flex-col gap-6 bg-background text-foreground">
      <InfoTab />
      <AboutSection />
      <ProjectsSection />
    </Reveal>
  );
}
