import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useCallback } from "react";
import { Code2, Palette, Smartphone, Zap, Database, GitBranch } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "End-to-end web applications built with modern technologies like React, Node.js, and cloud infrastructure.",
    features: ["Custom Web Apps", "API Development", "Database Design"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design that combines aesthetics with functionality to create memorable digital experiences.",
    features: ["Interface Design", "User Research", "Prototyping"]
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description: "Pixel-perfect implementations that work flawlessly across all devices and screen sizes.",
    features: ["Mobile-First", "Cross-Browser", "Accessibility"]
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your applications with modern optimization techniques and best practices.",
    features: ["Load Time", "SEO", "Core Web Vitals"]
  },
  {
    icon: Database,
    title: "Backend Solutions",
    description: "Scalable server architectures and database solutions that grow with your business.",
    features: ["Cloud Services", "Authentication", "Data Security"]
  },
  {
    icon: GitBranch,
    title: "DevOps & Deployment",
    description: "Streamlined deployment pipelines and infrastructure management for reliable applications.",
    features: ["CI/CD", "Monitoring", "Version Control"]
  }
];

const ServiceCard = ({ service, index }: { service: typeof services[number]; index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:via-transparent group-hover:to-primary/5 transition-all duration-500 pointer-events-none" />
      <div className="relative">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors group-hover:scale-110 transform duration-300">
          <service.icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {service.features.map((feature, fi) => (
            <span key={fi} className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Services & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From concept to deployment, I deliver comprehensive solutions tailored to your unique needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Start a Conversation
          </a>
        </motion.div>
      </div>
    </section>
  );
};
