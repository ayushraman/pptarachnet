'use client';

import { useEffect } from 'react';
import usePresentationStore from '@/lib/store/usePresentationStore';
import styles from './ThemeWrapper.module.css';

export default function ThemeWrapper({ children }) {
  const theme = usePresentationStore((state) => state.theme);

  useEffect(() => {
    // Apply the theme to a wrapper or document root
    if (theme === 'premium-dark') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }, [theme]);

  return (
    <div className={styles.wrapper}>
      {/* Dynamic abstract background elements could go here */}
      <div className={styles.backgroundBlob1} />
      <div className={styles.backgroundBlob2} />
      
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}
