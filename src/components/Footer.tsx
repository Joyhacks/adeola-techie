export const Footer = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-primary/20">
      <div className="max-w-6xl mx-auto">
        {/* Glowing divider */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent glow-purple" />
        
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            © 2025 Ilori Adeola Joy — Designed with Love & Automation.
          </p>
          
          <p className="text-sm text-muted-foreground/70">
            Built in the cosmic frontier of creativity and technology
          </p>
        </div>
      </div>
    </footer>
  );
};
