import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  { question: "What services do you offer?", answer: "I specialize in full-stack web development, UI/UX design, and mobile app development. This includes custom web applications, responsive websites, e-commerce solutions, and cross-platform mobile apps." },
  { question: "What is your typical project timeline?", answer: "Project timelines vary based on complexity. A simple landing page might take 1-2 weeks, while a full-featured web application could take 2-3 months." },
  { question: "How do you handle project communication?", answer: "I believe in transparent, regular communication. You'll receive weekly progress updates, and we can schedule check-in calls as needed." },
  { question: "Do you offer ongoing maintenance and support?", answer: "Yes! I offer flexible maintenance packages that include bug fixes, security updates, performance optimization, and feature enhancements." },
  { question: "What is your pricing structure?", answer: "I offer both fixed-price and hourly rate options depending on project requirements. I provide detailed quotes after understanding your needs." },
  { question: "How do we get started?", answer: "Simply reach out through the contact form or schedule a discovery call. We'll discuss your project goals, timeline, and budget." },
];

export const FAQSection = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="faq">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <HelpCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-muted-foreground mb-3 text-sm">Still have questions?</p>
          <a href="#contact" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors">
            Get in touch <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
