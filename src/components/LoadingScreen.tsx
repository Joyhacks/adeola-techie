import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

const VISITED_KEY = "portfolio_visited";

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);

  const skipLoading = useCallback(() => {
    setIsVisible(false);
    setTimeout(onComplete, 300);
  }, [onComplete]);

  useEffect(() => {
    // Check if returning visitor
    const hasVisited = localStorage.getItem(VISITED_KEY);
    
    if (hasVisited) {
      // Skip loading for returning visitors
      skipLoading();
      return;
    }

    // First-time visitor: show loading for 1 second
    const timer = setTimeout(() => {
      localStorage.setItem(VISITED_KEY, "true");
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 1000);

    return () => clearTimeout(timer);
  }, [onComplete, skipLoading]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 0.4,
                ease: "easeOut"
              }}
              className="relative"
            >
              <motion.div
                animate={{ 
                  boxShadow: [
                    "0 0 0 0 hsl(var(--primary) / 0.4)",
                    "0 0 0 20px hsl(var(--primary) / 0)",
                    "0 0 0 0 hsl(var(--primary) / 0)"
                  ]
                }}
                transition={{ 
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                className="rounded-full"
              >
                <motion.img
                  src="/favicon.png"
                  alt="Loading"
                  className="w-24 h-24 rounded-full"
                />
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="flex flex-col items-center gap-3"
            >
              <h2 className="text-xl font-semibold">Ilori Adeola Joy</h2>
              <motion.div 
                className="flex gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary"
                    animate={{ 
                      y: [0, -8, 0],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Skip button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={skipLoading}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Skip
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
