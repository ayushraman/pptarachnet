'use client';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import styles from './TitleSlide.module.css';

function HoloLayers() {
  return (
    <div className={styles.holoContainer}>
      <motion.div animate={{ y: [-15, 15, -15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className={styles.layerWrapper}>
        <div className={`${styles.layer} ${styles.layerBottom}`}>
          <div className={styles.gridLines}></div>
        </div>
      </motion.div>
      
      <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className={styles.layerWrapper}>
        <div className={`${styles.layer} ${styles.layerMiddle}`}>
          <div className={styles.threatDot}></div>
        </div>
      </motion.div>
      
      <motion.div animate={{ y: [-20, 20, -20] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }} className={styles.layerWrapper}>
        <div className={`${styles.layer} ${styles.layerTop}`}>
          <div className={styles.shieldIcon}>
            <Shield size={48} strokeWidth={1.5} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TitleSlide({ title, subtitle, author, members, college }) {
  const titleWords = title.split(' ');
  
  return (
    <div className={styles.container}>
      <div className={styles.leftContent}>
        <motion.div 
          className={styles.badge}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.pulseDot}></span>
          SYSTEM ONLINE
        </motion.div>

        <h1 className={styles.title}>
          {titleWords.map((word, i) => (
            <motion.span 
              key={i}
              className={`text-gradient ${styles.word}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + (i * 0.15), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </h1>
        
        {subtitle && (
          <motion.h2 
            className={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            {subtitle}
          </motion.h2>
        )}
        
        {author && (
          <motion.div 
            className={styles.authorSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <p className={styles.authorName}>{author}</p>
            {(members || college) && (
              <div className={styles.teamDetails}>
                {members && <p className={styles.members}>{members}</p>}
                {college && <p className={styles.college}>{college}</p>}
              </div>
            )}
          </motion.div>
        )}
      </div>
      
      <div className={styles.rightContent}>
        <HoloLayers />
      </div>
    </div>
  );
}
