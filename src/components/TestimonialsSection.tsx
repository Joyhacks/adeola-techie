import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Business Owner",
    company: "TechStart Inc",
    content: "Ilori transformed our outdated website into a modern, automated system. The attention to detail and UX expertise is brilliant. Zero downtime during migration!",
    initials: "SM",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Product Manager",
    company: "InnovateCo",
    content: "Her automation expertise saved us hours every week. The workflows she built integrate seamlessly with our existing systems. Highly recommend!",
    initials: "DC",
    rating: 5,
  },
  {
    name: "Emma Johnson",
    role: "Marketing Director",
    company: "GrowthLabs",
    content: "Working with Ilori was exceptional. She understood our vision and delivered beyond expectations. The design is stunning and conversion rates increased by 45%.",
    initials: "EJ",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-24 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Client Testimonials
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by businesses and startups worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>

                <p className="text-foreground/90 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-3">
                  <Avatar className="border-2 border-primary/30">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
