export const FooterSection = () => {
  return (
    <footer className="relative py-12 px-4 border-t border-primary/20 bg-card/30 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-muted-foreground text-sm">
          © 2025 Ilori Adeola Joy — Designed with Love & Automation
        </p>
        <p className="text-muted-foreground/60 text-xs mt-2">
          Building digital experiences that think, move, and convert
        </p>
      </div>
    </footer>
  );
};
