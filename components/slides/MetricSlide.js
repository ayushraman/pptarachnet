'use client';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import styles from './MetricSlide.module.css';
import { formatText } from '@/lib/utils/formatText';

function Counter({ value, suffix = '', prefix = '' }) {
  const [hasStarted, setHasStarted] = useState(false);
  const count = useMotionValue(0);
  
  // Extract number from string like "50+" or "$4.88M"
  const numericVal = parseFloat(value.replace(/[^0-9.]/g, ''));
  const rounded = useTransform(count, (latest) => {
    return latest % 1 !== 0 ? latest.toFixed(2) : Math.round(latest);
  });

  useEffect(() => {
    const controls = animate(count, numericVal, {
      duration: 2,
      ease: "easeOut",
      onPlay: () => setHasStarted(true)
    });
    return controls.stop;
  }, [numericVal, count]);

  return (
    <span className={styles.counter}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function MetricSlide({ title, items }) {
  // Items might look like: "50+ New CVEs Published Every Day", "$4.88M Average Cost..."
  
  const parseMetric = (str) => {
    const parts = str.split(' ');
    const metric = parts[0];
    const desc = parts.slice(1).join(' ');
    
    // Check if the whole string is a quote
    if (str.startsWith('"')) {
      return { isQuote: true, text: str };
    }
    
    let prefix = '';
    let suffix = '';
    let numStr = metric;
    
    if (metric.startsWith('$')) { prefix = '$'; numStr = metric.substring(1); }
    if (metric.endsWith('+')) { suffix = '+'; numStr = numStr.slice(0, -1); }
    if (metric.endsWith('M')) { suffix = 'M'; numStr = numStr.slice(0, -1); }
    
    // Check if it's actually a number
    if (isNaN(parseFloat(numStr))) {
       return { isQuote: true, text: str };
    }
    
    return { isQuote: false, prefix, suffix, numStr, desc };
  };

  return (
    <div className={styles.container}>
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {title}
      </motion.h2>
      
      <div className={styles.metricGrid}>
        {items.map((item, i) => {
          const parsed = parseMetric(item);
          if (parsed.isQuote) {
            return (
              <motion.div 
                key={i} 
                className={styles.quoteWrapper}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.2 }}
              >
                <div className={styles.quoteMark}>"</div>
                <p className={styles.quoteText}>{formatText(parsed.text.replace(/"/g, ''))}</p>
              </motion.div>
            );
          }
          
          return (
            <motion.div 
              key={i} 
              className={styles.metricCard}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2, type: 'spring' }}
            >
              <div className="text-gradient">
                <Counter value={parsed.numStr} prefix={parsed.prefix} suffix={parsed.suffix} />
              </div>
              <p className={styles.metricDesc}>{formatText(parsed.desc)}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
