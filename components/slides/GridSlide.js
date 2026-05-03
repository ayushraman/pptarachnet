'use client';
import { motion } from 'framer-motion';
import styles from './GridSlide.module.css';
import { Shield, Activity, Zap, Layers, Network, Fingerprint } from 'lucide-react';
import { formatText } from '@/lib/utils/formatText';

const icons = [Shield, Activity, Zap, Layers, Network, Fingerprint];

export default function GridSlide({ title, items }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200 } }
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
      
      <motion.div 
        className={styles.grid}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {items.map((item, i) => {
          const Icon = icons[i % icons.length];
          // Simple parsing if item is "Header: Description"
          const parts = item.split(': ');
          const hasHeader = parts.length > 1;
          
          return (
            <motion.div key={i} variants={itemAnim} className="glass-card">
              <div className={styles.iconWrapper}>
                <Icon size={24} className={styles.icon} />
              </div>
              {hasHeader ? (
                <>
                  <h3 className={styles.cardHeader}>{formatText(parts[0])}</h3>
                  <p className={styles.cardText}>{formatText(parts.slice(1).join(': '))}</p>
                </>
              ) : (
                <p className={styles.cardTextBig}>{formatText(item)}</p>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
