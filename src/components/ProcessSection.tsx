import { motion } from "framer-motion";
import { Search, Palette, Code2, Rocket, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discovery",
    description: "Understanding your vision, goals, and requirements through in-depth consultation.",
    details: ["Requirements gathering", "Market research", "Project scoping"],
  },
  {
    icon: Palette,
    number: "02",
    title: "Design",
    description: "Crafting intuitive interfaces and experiences that align with your brand.",
    details: ["Wireframing", "UI/UX Design", "Prototyping"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Development",
    description: "Building robust, scalable solutions with clean, maintainable code.",
    details: ["Frontend & Backend", "Testing & QA", "Performance optimization"],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch",
    description: "Deploying your project with ongoing support and maintenance.",
    details: ["Deployment", "Monitoring", "Continuous support"],
  },
];

export const ProcessSection = () => {
  return (
    <section id="process" className="py-20 md:py-32 px-4 sm:px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How I Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Process</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A proven workflow that ensures quality delivery and client satisfaction at every stage.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Connector arrow (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-12 -right-2 z-10 text-muted-foreground/30">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}

              <div className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                {/* Number & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl font-bold text-muted-foreground/20 group-hover:text-primary/20 transition-colors">
                    {step.number}
                  </span>
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <step.icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {step.description}
                </p>

                {/* Details */}
                <ul className="space-y-1">
                  {step.details.map((detail, detailIndex) => (
                    <li
                      key={detailIndex}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
