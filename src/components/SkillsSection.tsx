import { Figma, Code, Zap, Palette, Boxes, Sparkles, Laptop, Globe, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const skills = [
  { icon: Figma, name: "Figma", percentage: 95, color: "hsl(var(--primary))", experience: "4+ years", description: "UI/UX Design & Prototyping" },
  { icon: Code, name: "Wix", percentage: 90, color: "hsl(280, 70%, 60%)", experience: "3+ years", description: "Website Development" },
  { icon: Zap, name: "Flutterflow", percentage: 85, color: "hsl(200, 80%, 55%)", experience: "2+ years", description: "Mobile App Development" },
  { icon: Code, name: "React", percentage: 88, color: "hsl(190, 90%, 50%)", experience: "3+ years", description: "Frontend Development" },
  { icon: Palette, name: "HTML/CSS", percentage: 92, color: "hsl(15, 80%, 55%)", experience: "5+ years", description: "Web Fundamentals" },
  { icon: Boxes, name: "UI/UX Design", percentage: 90, color: "hsl(330, 70%, 55%)", experience: "4+ years", description: "User Experience Design" },
  { icon: Laptop, name: "JTL", percentage: 85, color: "hsl(145, 60%, 45%)", experience: "2+ years", description: "E-commerce Solutions" },
  { icon: Sparkles, name: "Replit", percentage: 88, color: "hsl(45, 90%, 50%)", experience: "2+ years", description: "Cloud Development" },
  { icon: Globe, name: "Webflow", percentage: 82, color: "hsl(220, 70%, 55%)", experience: "2+ years", description: "No-Code Web Design" },
  { icon: Cpu, name: "Lovable", percentage: 90, color: "hsl(var(--primary))", experience: "1+ years", description: "AI-Powered Development" },
];

interface CircularProgressProps {
  percentage: number;
  color: string;
  icon: React.ElementType;
  name: string;
  index: number;
  experience: string;
  description: string;
}

const CircularProgress = ({ percentage, color, icon: Icon, name, index, experience, description }: CircularProgressProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);
  const [isTapped, setIsTapped] = useState(false);
  
  const isActive = isHovered || isTapped;
  
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const handleTap = () => {
    setIsTapped(prev => !prev);
  };

  // Close tooltip when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !(ref.current as HTMLElement).contains(e.target as Node)) {
        setIsTapped(false);
      }
    };
    
    if (isTapped) {
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isTapped]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleTap}
      className="flex flex-col items-center gap-3 cursor-pointer group select-none"
    >
      <div className="relative w-28 h-28 sm:w-32 sm:h-32">
        {/* Glow effect on hover/tap */}
        <motion.div
          className="absolute inset-0 rounded-full blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: isActive ? 0.4 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ backgroundColor: color }}
        />
        
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 100 100">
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
            animate={isInView ? { 
              strokeDashoffset,
              strokeWidth: isActive ? 10 : 8,
            } : { strokeDashoffset: circumference }}
            transition={{ 
              strokeDashoffset: { duration: 1.5, delay: index * 0.1, ease: "easeOut" },
              strokeWidth: { duration: 0.2 }
            }}
            className="drop-shadow-[0_0_8px_var(--tw-shadow-color)]"
            style={{ 
              "--tw-shadow-color": color,
              filter: isActive ? `drop-shadow(0 0 12px ${color})` : `drop-shadow(0 0 6px ${color})`
            } as React.CSSProperties}
          />
          
          {/* Secondary decorative ring on hover/tap */}
          <motion.circle
            cx="50"
            cy="50"
            r={radius + 6}
            fill="none"
            stroke={color}
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ 
              opacity: isActive ? 0.6 : 0,
              rotate: isActive ? 360 : 0
            }}
            transition={{ 
              opacity: { duration: 0.3 },
              rotate: { duration: 8, repeat: Infinity, ease: "linear" }
            }}
            style={{ transformOrigin: "50px 50px" }}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <motion.div 
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-1"
            style={{ backgroundColor: `${color}20` }}
            animate={{ 
              scale: isActive ? 1.1 : 1,
              backgroundColor: isActive ? `${color}30` : `${color}20`
            }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ rotate: isActive ? 360 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color }} />
            </motion.div>
          </motion.div>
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
      
      <div className="text-center">
        <span className="font-medium text-sm sm:text-base text-foreground block">
          {name}
        </span>
        
        {/* Additional details on hover/tap */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isActive ? 1 : 0,
            height: isActive ? "auto" : 0
          }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden"
        >
          <span className="text-xs text-primary font-semibold block mt-1">
            {experience}
          </span>
          <span className="text-xs text-muted-foreground block">
            {description}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8">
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
              experience={skill.experience}
              description={skill.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
