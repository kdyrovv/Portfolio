import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
  key?: React.Key;
}

function Char({ char, progress, range }: CharProps) {
  // Maps target scroll progress interval of this character to opacity [0.2, 1]
  const opacity = useTransform(progress, range, [0.2, 1]);
  const isSpace = char === " ";

  return (
    <span className="relative inline-block select-none">
      <span className="invisible">{isSpace ? "\u00A0" : char}</span>
      <motion.span style={{ opacity }} className="absolute top-0 left-0">
        {isSpace ? "\u00A0" : char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function AnimatedText({ text, className = "", style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const chars = text.split("");
  const total = chars.length;

  return (
    <p ref={containerRef} className={`${className} inline-wrap`} style={style}>
      {chars.map((char, i) => {
        // Distribute the character fade offsets smoothly along the progress track
        // We use a window of i/total to (i + 4)/total for a gorgeous gradual drag reveal
        const start = i / total;
        const end = Math.min(1, (i + 4) / total);
        return (
          <Char
            key={i}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
