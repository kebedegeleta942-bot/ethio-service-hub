import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';

interface MobileSidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  label: string;
  /** Hide the built-in close button when the sidebar already has its own. */
  hideCloseButton?: boolean;
  children: React.ReactNode;
}

const Panel: React.FC<Omit<MobileSidebarDrawerProps, 'isOpen'>> = ({ onClose, label, hideCloseButton, children }) => {
  const reduce = useReducedMotion();
  const ref = useFocusTrap<HTMLDivElement>(true, onClose);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div className="md:hidden fixed inset-0 z-50">
      <motion.div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-white dark:bg-slate-900 shadow-2xl overflow-y-auto focus:outline-none [&>aside]:w-full [&>aside]:min-h-full [&>aside]:border-r-0"
        initial={reduce ? false : { x: '-100%' }}
        animate={{ x: 0 }}
        exit={reduce ? { opacity: 0 } : { x: '-100%' }}
        transition={{ type: 'tween', duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {!hideCloseButton && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 z-10 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        {children}
      </motion.div>
    </div>
  );
};

/** Slide-in navigation drawer for small screens (focus-trapped, Esc to close, animated). */
export const MobileSidebarDrawer: React.FC<MobileSidebarDrawerProps> = ({ isOpen, ...rest }) => (
  <AnimatePresence>{isOpen && <Panel {...rest} />}</AnimatePresence>
);
