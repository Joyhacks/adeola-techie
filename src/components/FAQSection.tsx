import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "I specialize in full-stack web development, UI/UX design, and mobile app development. This includes custom web applications, responsive websites, e-commerce solutions, and cross-platform mobile apps using modern technologies like React, Next.js, and React Native."
  },
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on complexity and scope. A simple landing page might take 1-2 weeks, while a full-featured web application could take 2-3 months. During our discovery call, I'll provide a detailed timeline tailored to your specific project requirements."
  },
  {
    question: "How do you handle project communication?",
    answer: "I believe in transparent, regular communication. You'll receive weekly progress updates, and we can schedule check-in calls as needed. I use tools like Slack or your preferred platform for quick questions and feedback throughout the project."
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer: "Yes! I offer flexible maintenance packages that include bug fixes, security updates, performance optimization, and feature enhancements. We can discuss the best support plan for your needs after project completion."
  },
  {
    question: "What is your pricing structure?",
    answer: "I offer both fixed-price and hourly rate options depending on project requirements. Fixed pricing works best for well-defined projects, while hourly rates suit ongoing work or projects with evolving scope. I provide detailed quotes after understanding your needs."
  },
  {
    question: "Can you work with my existing team?",
    answer: "Absolutely! I frequently collaborate with in-house teams, other developers, and designers. I'm comfortable integrating into existing workflows, using your preferred tools, and adapting to your team's processes."
  },
  {
    question: "What technologies do you specialize in?",
    answer: "My core stack includes React, TypeScript, Next.js, Node.js, and modern CSS frameworks like Tailwind. I also work with databases like PostgreSQL and MongoDB, and cloud platforms including AWS and Vercel. I'm always learning and adapting to new technologies."
  },
  {
    question: "How do we get started?",
    answer: "Simply reach out through the contact form or schedule a discovery call. We'll discuss your project goals, timeline, and budget. After understanding your needs, I'll provide a proposal outlining the scope, timeline, and investment required."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const
    }
  }
};

export const FAQSection = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden" id="faq">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <HelpCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Got Questions?</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
              Questions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are answers to some common questions about my services, process, and how we can work together.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl px-6 data-[state=open]:bg-card/80 transition-colors"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-medium hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Still have questions? I'd love to hear from you.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Get in touch
            <span className="text-lg">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
