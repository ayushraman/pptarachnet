'use client';

import { motion, AnimatePresence } from 'framer-motion';
import styles from './SlideWrapper.module.css';

const variants = {
  enter: (direction) => {
    return {
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    };
  }
};

export default function SlideWrapper({ children, slideKey, direction }) {
  return (
    <AnimatePresence initial={false} custom={direction}>
      <motion.div
        key={slideKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          x: { type: "spring", stiffness: 300, damping: 30 },
          opacity: { duration: 0.2 },
          scale: { duration: 0.4 }
        }}
        className={styles.slideContainer}
      >
        <div className={`glass-panel ${styles.slideContent}`}>
          {children}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
