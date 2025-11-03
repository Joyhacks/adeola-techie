import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Exceptional work! The attention to detail and technical expertise delivered beyond our expectations.",
    name: "Sarah Johnson",
    role: "CTO",
    company: "TechVision Inc."
  },
  {
    quote: "A true professional who transformed our vision into a stunning, high-performance application.",
    name: "Michael Chen",
    role: "Product Manager",
    company: "InnovateLabs"
  },
  {
    quote: "Outstanding collaboration and problem-solving skills. Delivered a complex project ahead of schedule.",
    name: "Emily Rodriguez",
    role: "CEO",
    company: "StartupFlow"
  },
  {
    quote: "The quality of code and design exceeded all expectations. Highly recommended for any project.",
    name: "David Kim",
    role: "Engineering Lead",
    company: "DataStream"
  },
  {
    quote: "Incredible talent with a deep understanding of modern web technologies and user experience.",
    name: "Lisa Thompson",
    role: "Creative Director",
    company: "PixelCraft Studios"
  }
];

export const TestimonialsSection = () => {
  // Duplicate testimonials for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-muted-foreground text-lg">
            What clients say about working with me
          </p>
        </div>

        <div className="relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          {/* Scrolling container */}
          <div className="testimonials-scroll-container group">
            <div className="testimonials-scroll-content">
              {duplicatedTestimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="testimonial-card flex-shrink-0 w-[400px] bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <svg
                        className="w-8 h-8 text-primary/50"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                    <p className="text-foreground/90 mb-6 text-base leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .testimonials-scroll-container {
          width: 100%;
          overflow: hidden;
        }

        .testimonials-scroll-content {
          display: flex;
          gap: 1.5rem;
          animation: scroll 40s linear infinite;
          width: fit-content;
        }

        .testimonials-scroll-container:hover .testimonials-scroll-content {
          animation-play-state: paused;
        }

        .testimonial-card {
          position: relative;
        }

        .testimonial-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--accent) / 0.1));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .testimonial-card:hover::before {
          opacity: 1;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 768px) {
          .testimonial-card {
            width: 320px;
          }
          
          .testimonials-scroll-content {
            animation-duration: 30s;
          }
        }
      `}</style>
    </section>
  );
};
