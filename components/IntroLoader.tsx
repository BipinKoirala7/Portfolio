"use client";

import { useState } from "react";
import LoadingSvg from "./LoadingSvg";
import { AnimatePresence, motion } from "motion/react";

const gap = 0.1;
const pause = 0.3;

export function IntroLoader() {
  const [showLoader, setShowLoader] = useState(true);
  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-background"
          key="intro-loader"
          exit={{ opacity: 0, transition: { duration: 0.5, delay: pause} }}
          transition={{ duration: 0.5, delay: gap * 10 }}
          onAnimationEnd={(e) => {
            if((e.target as Element).hasAttribute("data-last")){
              setShowLoader(false);
            }
          }}
        >
          <LoadingSvg gap={gap}/>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
