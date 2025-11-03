export const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-12 tracking-tight">
          About
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a designer and developer with over 5 years of experience building digital products for clients worldwide.
            </p>
            
            <p>
              My work focuses on creating solutions that are both functional and well-designed. I specialize in full-stack development, UI/UX design, and workflow automation.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <div className="text-4xl font-semibold mb-2">5+</div>
              <div className="text-muted-foreground">Years experience</div>
            </div>
            
            <div>
              <div className="text-4xl font-semibold mb-2">50+</div>
              <div className="text-muted-foreground">Projects completed</div>
            </div>
            
            <div>
              <div className="text-4xl font-semibold mb-2">30+</div>
              <div className="text-muted-foreground">Happy clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
