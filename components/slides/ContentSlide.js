'use client';
import { motion } from 'framer-motion';
import styles from './ContentSlide.module.css';

export default function ContentSlide({ title, items }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className={styles.container}>
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>
      
      <motion.ul 
        className={styles.list}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {items.map((item, i) => (
          <motion.li key={i} variants={itemAnim} className={styles.listItem}>
            <div className={styles.bullet}></div>
            <span>{item}</span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
