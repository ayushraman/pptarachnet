'use client';
import { motion } from 'framer-motion';
import styles from './ImpactSlide.module.css';

export default function ImpactSlide({ title, subtitle, author }) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <motion.h1 
          className={`text-gradient ${styles.title}`}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.h2 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {subtitle}
          </motion.h2>
        )}
      </div>
      
      {author && (
        <motion.div 
          className={styles.authorSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className={styles.line}></div>
          <p className={styles.authorName}>{author}</p>
          <div className={styles.line}></div>
        </motion.div>
      )}
    </div>
  );
}
