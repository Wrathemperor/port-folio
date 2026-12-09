import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

const Character: React.FC<{
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}> = ({ char, progress, start, end }) => {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const color = useTransform(
    progress,
    [start, end],
    ['rgba(187, 204, 215, 0.25)', 'rgba(255, 255, 255, 1)']
  );

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span
        style={{ opacity, color }}
        className="absolute inset-0 select-none"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndexCounter = 0;

  return (
    <p
      ref={containerRef}
      className={`flex flex-wrap leading-relaxed tracking-normal font-normal ${className}`}
    >
      {words.map((word, wIdx) => {
        const wordChars = word.split('');
        return (
          <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.35em]">
            {wordChars.map((char) => {
              const i = charIndexCounter++;
              const start = i / totalChars;
              const end = Math.min(1, (i + 1) / totalChars + 0.05);
              return (
                <Character
                  key={i}
                  char={char}
                  progress={scrollYProgress}
                  start={start}
                  end={end}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
};
