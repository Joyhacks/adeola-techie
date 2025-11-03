export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-2">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          </div>
          
          <div className="md:col-span-3 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm <span className="text-foreground font-semibold">Ilori Adeola Joy</span>, a full-stack developer 
              and designer with a passion for creating digital experiences that are both beautiful and functional.
            </p>
            
            <p>
              With over 5 years of experience, I've helped businesses and startups bring their ideas to life through 
              clean code, thoughtful design, and intelligent automation. My approach combines technical expertise 
              with creative problem-solving.
            </p>
            
            <p>
              I specialize in building web applications with React and TypeScript, designing intuitive user interfaces, 
              and creating automation workflows that save time and reduce errors. I'm also a certified Wix Expert, 
              helping clients build professional websites that drive results.
            </p>

            <p>
              When I'm not coding or designing, I'm exploring new technologies, contributing to open-source projects, 
              or sharing knowledge with the developer community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
