import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ANNOUNCEMENTS } from '@/data/content';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    setDismissed(sessionStorage.getItem('amrin-announcement') === 'closed');
    if (reduced) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((current) => (current + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <motion.div
      className="announcement-shell"
      initial={false}
      animate={{ height: dismissed ? 0 : 'auto', opacity: dismissed ? 0 : 1 }}
      inert={dismissed}
      transition={{ duration: reduced ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="announcement-inner">
        <span className="announcement-sheen" aria-hidden />
        <div className="announcement-message">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -12 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="announcement-gem" aria-hidden />
              {ANNOUNCEMENTS[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="announcement-actions">
          <a href="#appointment" className="announcement-book">Book now →</a>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Dismiss announcement"
            className="announcement-close"
            onClick={() => {
              sessionStorage.setItem('amrin-announcement', 'closed');
              setDismissed(true);
            }}
          >
            <X size={16} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
