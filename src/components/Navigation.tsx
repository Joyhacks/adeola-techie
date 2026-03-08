import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger, DrawerClose } from "@/components/ui/drawer";
import { Home, FolderOpen, Wrench, BarChart3, PenTool, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const navItems = [
  { icon: Home, label: "Home", action: "home" },
  { icon: FolderOpen, label: "Work", action: "work" },
  { icon: Wrench, label: "Services", action: "services" },
  { icon: BarChart3, label: "Skills", action: "skills" },
  { icon: PenTool, label: "About", action: "about" },
  { icon: Mail, label: "Contact", action: "contact" },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ["contact", "skills", "services", "work", "about"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 300) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection("home");
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (action: string) => {
    if (action === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "about") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById("about");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(action);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop: Centered floating icon nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block"
      >
        <TooltipProvider delayDuration={0}>
          <div className="flex items-center gap-1 px-2 py-2 rounded-2xl bg-card/80 backdrop-blur-xl border border-border/50 shadow-lg shadow-primary/5">
            {navItems.map((item) => (
              <Tooltip key={item.action}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => handleNav(item.action)}
                    className={`relative p-3 rounded-xl transition-all duration-300 ${
                      activeSection === item.action
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ))}
            
            <div className="w-px h-6 bg-border mx-1" />
            
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="relative p-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-300 overflow-hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={theme}
                      initial={{ y: -16, opacity: 0, rotate: -90 }}
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      exit={{ y: 16, opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="block"
                    >
                      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                Toggle theme
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </motion.nav>

      {/* Mobile nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className={`transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-background/60 backdrop-blur-sm"}`}>
          <div className="flex items-center justify-between h-14 px-4">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <img src="/favicon.png" alt="Ilori Adeola Joy" className="w-8 h-8 rounded-full" />
            </Link>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-9 w-9 overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ y: -14, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 14, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="block"
                  >
                    {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
              </Button>
              <Drawer open={isOpen} onOpenChange={setIsOpen}>
                <DrawerTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Menu className="h-5 w-5" />
                  </Button>
                </DrawerTrigger>
                <DrawerContent className="h-[55vh]">
                  <div className="flex justify-end p-4">
                    <DrawerClose asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                      </Button>
                    </DrawerClose>
                  </div>
                  <nav className="flex flex-col gap-2 px-6 pb-6">
                    {navItems.map((item) => (
                      <button
                        key={item.action}
                        onClick={() => {
                          setIsOpen(false);
                          handleNav(item.action);
                        }}
                        className={`flex items-center gap-4 text-lg font-medium transition-colors text-left py-3 px-4 rounded-xl ${
                          activeSection === item.action
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </button>
                    ))}
                  </nav>
                </DrawerContent>
              </Drawer>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
