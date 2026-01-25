import { Figma, Code, Zap, Palette, Boxes, Sparkles, Laptop, Globe, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { icon: Figma, name: "Figma", percentage: 95, color: "hsl(var(--primary))" },
  { icon: Code, name: "Wix", percentage: 90, color: "hsl(280, 70%, 60%)" },
  { icon: Zap, name: "Flutterflow", percentage: 85, color: "hsl(200, 80%, 55%)" },
  { icon: Code, name: "React", percentage: 88, color: "hsl(190, 90%, 50%)" },
  { icon: Palette, name: "HTML/CSS", percentage: 92, color: "hsl(15, 80%, 55%)" },
  { icon: Boxes, name: "UI/UX Design", percentage: 90, color: "hsl(330, 70%, 55%)" },
  { icon: Laptop, name: "JTL", percentage: 85, color: "hsl(145, 60%, 45%)" },
  { icon: Sparkles, name: "Replit", percentage: 88, color: "hsl(45, 90%, 50%)" },
  { icon: Globe, name: "Webflow", percentage: 82, color: "hsl(220, 70%, 55%)" },
  { icon: Cpu, name: "Lovable", percentage: 90, color: "hsl(var(--primary))" },
];

interface CircularProgressProps {
  percentage: number;
  color: string;
  icon: React.ElementType;
  name: string;
  index: number;
}

const CircularProgress = ({ percentage, color, icon: Icon, name, index }: CircularProgressProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center gap-3"
    >
      <div className="relative w-28 h-28 sm:w-32 sm:h-32">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            className="opacity-30"
          />
          {/* Animated progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
            transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
            className="drop-shadow-[0_0_8px_var(--tw-shadow-color)]"
            style={{ "--tw-shadow-color": color } as React.CSSProperties}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div 
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-1"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color }} />
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.8 }}
            className="text-lg sm:text-xl font-bold text-foreground"
          >
            {percentage}%
          </motion.span>
        </div>
      </div>
      
      <span className="font-medium text-sm sm:text-base text-foreground text-center">
        {name}
      </span>
    </motion.div>
  );
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 md:mb-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proficiency levels across my core technologies and tools
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 md:gap-10">
          {skills.map((skill, index) => (
            <CircularProgress
              key={skill.name}
              percentage={skill.percentage}
              color={skill.color}
              icon={skill.icon}
              name={skill.name}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
