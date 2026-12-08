"use client";
import * as motion from "motion/react-client";
import { containerVariants } from "@/lib/lib";
import { useIntro } from "@/components/provider/IntroProvider";

export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { done } = useIntro();
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={done ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
