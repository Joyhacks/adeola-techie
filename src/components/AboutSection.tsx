import { Award, Users, Code, Zap, Target, Rocket } from "lucide-react";

export const AboutSection = () => {
  const workProcess = [
    {
      icon: Target,
      title: "Discover",
      description: "Understanding your vision, goals, and target audience",
    },
    {
      icon: Code,
      title: "Design",
      description: "Creating intuitive interfaces and user experiences",
    },
    {
      icon: Zap,
      title: "Automate",
      description: "Building intelligent workflows and systems",
    },
    {
      icon: Rocket,
      title: "Deliver",
      description: "Launching scalable solutions that drive results",
    },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            
            <div className="space-y-4 text-foreground/90 leading-relaxed text-lg">
              <p>
                I'm <span className="font-semibold text-foreground">Ilori Adeola Joy</span> — a digital problem solver who blends design elegance, development precision, and workflow intelligence.
              </p>
              
              <p>
                With over 5 years of experience, I've helped brands and startups turn ideas into scalable digital realities. My expertise spans the full spectrum — from crafting pixel-perfect interfaces to building complex automation systems that save hours of manual work.
              </p>
              
              <p>
                I believe great digital products are born at the intersection of beautiful design, clean code, and intelligent automation. That's where I thrive.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all card-hover">
              <Award className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">5+ Years Experience</h3>
              <p className="text-muted-foreground">
                Building digital products for clients across various industries worldwide.
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all card-hover">
              <Users className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">30+ Happy Clients</h3>
              <p className="text-muted-foreground">
                Trusted by businesses worldwide to deliver exceptional, results-driven solutions.
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all card-hover">
              <Code className="w-10 h-10 text-primary-glow mb-4" />
              <h3 className="text-xl font-bold mb-2">50+ Projects Delivered</h3>
              <p className="text-muted-foreground">
                From small websites to complex applications and intelligent automation systems.
              </p>
            </div>
          </div>
        </div>

        {/* How I Work Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">How I Work</h3>
            <p className="text-xl text-muted-foreground">
              A proven process that delivers exceptional results
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workProcess.map((step, index) => (
              <div
                key={index}
                className="relative bg-card/30 backdrop-blur-sm border border-border rounded-2xl p-6 text-center group hover:border-primary/50 transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {index + 1}
                </div>
                
                <div className="w-16 h-16 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                
                <h4 className="text-lg font-bold mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
