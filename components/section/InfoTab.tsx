import { getProfileData } from "@/lib/data";
import { LinkButton } from "../ui/LinkButton";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../ui/Icons";
import { containerVariants, itemVariants } from "@/lib/lib";

import * as motion from "motion/react-client";

export function InfoTab() {
  const profile = getProfileData();

  return (
    <motion.div
      className="w-full flex flex-col gap-6 px-8 py-12"
      variants={containerVariants}
    >
      <motion.div className="flex flex-col gap-4" variants={itemVariants}>
        <h2 className="text-5xl font-bold">{profile.name}</h2>
        <p className="text-lg font-semibold">{profile.talent_description}</p>
        <p className="text-foreground/75">{profile.short_description}</p>
      </motion.div>
      <motion.div className="flex gap-2" variants={itemVariants}>
        <LinkButton href={profile.email}>
          <MailIcon />
        </LinkButton>
        <LinkButton href={profile.github_account}>
          <GitHubIcon />
        </LinkButton>
        <LinkButton href={profile.linkedIn_account}>
          <LinkedInIcon />
        </LinkButton>
      </motion.div>
    </motion.div>
  );
}
