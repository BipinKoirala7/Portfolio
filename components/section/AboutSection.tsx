import { getProfileData } from "@/lib/data";
import { containerVariants, itemVariants } from "@/lib/lib";
import * as motion from "motion/react-client";
import { StickyHeader } from "../ui/StickyHeader";

export function AboutSection() {
  const profile = getProfileData();
  return (
    <motion.div
      className="w-full px-8 flex flex-col gap-4"
      variants={containerVariants}
    >
      <motion.h1 variants={itemVariants} className="sticky top-0">
        <StickyHeader>ABOUT</StickyHeader>
      </motion.h1>
      {profile.description.map((desc, index) => (
        <motion.p
          key={index}
          variants={itemVariants}
          className="text-foreground/75"
        >
          {desc}
        </motion.p>
      ))}
    </motion.div>
  );
}
