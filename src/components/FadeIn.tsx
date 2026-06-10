import React from "react";
import { motion } from "motion/react";
import { FadeInProps } from "../types";

// Cached motion components to prevent unmounting/remounting on render
const motionCache: Record<string, any> = {};

function getMotionComponent(tag: string) {
  if (!motionCache[tag]) {
    // Uses motion.create() as specified by the user
    motionCache[tag] = motion.create(tag as any);
  }
  return motionCache[tag];
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
  ...props
}: FadeInProps & React.HTMLAttributes<HTMLElement>) {
  const MotionTag = getMotionComponent(as);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
