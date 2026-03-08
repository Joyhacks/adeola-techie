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

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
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
