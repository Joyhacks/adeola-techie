import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number; // 0 = no parallax, 1 = max
  glowColor?: string;
}

export const ParallaxSection = ({
  children,
  className = "",
  speed = 0.3,
  glowColor,
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 60}px`, `-${speed * 60}px`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {glowColor && (
        <motion.div
          style={{ y }}
          className="absolute inset-0 pointer-events-none"
        >
          <div
            className="absolute top-1/3 -left-20 w-72 h-72 rounded-full blur-3xl opacity-[0.04]"
            style={{ background: glowColor }}
          />
          <div
            className="absolute bottom-1/3 -right-20 w-64 h-64 rounded-full blur-3xl opacity-[0.03]"
            style={{ background: glowColor }}
          />
        </motion.div>
      )}
      {children}
    </div>
  );
};
