import { motion } from "framer-motion";

const brands = [
  "Google", "Microsoft", "Amazon", "Shopify", "Stripe",
  "Vercel", "Figma", "Slack", "Notion", "Linear",
  "GitHub", "Supabase", "Cloudflare", "Webflow",
];

export const LogoMarquee = () => {
  const duplicated = [...brands, ...brands];

  return (
    <section className="py-12 sm:py-16 overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-8 sm:mb-10 px-4"
      >
        Trusted by teams & brands worldwide
      </motion.p>

      <div className="flex marquee-track">
        {duplicated.map((brand, i) => (
          <div
            key={`${brand}-${i}`}
            className="flex-shrink-0 mx-6 sm:mx-10 flex items-center justify-center"
          >
            <span className="text-base sm:text-lg font-semibold text-muted-foreground/40 whitespace-nowrap tracking-wide select-none hover:text-muted-foreground/70 transition-colors duration-300">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
