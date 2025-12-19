import { Link } from "react-router-dom";

export const FooterSection = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/favicon.png" alt="Ilori Adeola Joy" className="w-10 h-10 rounded-full" />
          <span className="text-lg font-semibold">Ilori Adeola Joy</span>
        </Link>
        
        <p className="text-sm text-muted-foreground">
          © 2025 Ilori Adeola Joy. All rights reserved.
        </p>
        
        <p className="text-sm text-muted-foreground">
          Designed & Developed with passion
        </p>
      </div>
    </footer>
  );
};
