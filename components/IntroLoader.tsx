"use client";

import { useState } from "react";
import LoadingSvg from "@/components/LoadingSvg";
import { AnimatePresence, motion } from "motion/react";
import { useIntro } from "./provider/IntroProvider";

const gap = 0.075;
const pause = 0.1;

export function IntroLoader() {
  const [showLoader, setShowLoader] = useState(true);
  const { setDone } = useIntro();
  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-background"
          key="intro-loader"
          exit={{ opacity: 0, transition: { duration: 0.5, delay: pause } }}
          transition={{ duration: 0.25, delay: gap * 10 }}
          onAnimationEnd={(e) => {
            if ((e.target as Element).hasAttribute("data-last")) {
              setShowLoader(false);
              setDone(true);
            }
          }}
        >
          <LoadingSvg gap={gap} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
