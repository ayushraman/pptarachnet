'use client';
import usePresentationStore from '@/lib/store/usePresentationStore';
import { Palette } from 'lucide-react';
import { useState } from 'react';
import styles from './ThemeSwitcher.module.css';

export default function ThemeSwitcher() {
  const { theme, setTheme } = usePresentationStore();
  const [isOpen, setIsOpen] = useState(false);
  
  const themes = [
    { id: 'premium-dark', name: 'Premium Dark' },
    { id: 'glass-light', name: 'Glass Light' },
    { id: 'cyberpunk', name: 'Cyberpunk' }
  ];

  return (
    <div className={styles.container}>
      <button 
        className={styles.toggleBtn}
        onClick={() => setIsOpen(!isOpen)}
        title="Change Theme"
      >
        <Palette size={20} />
      </button>
      
      {isOpen && (
        <div className={styles.menu}>
          {themes.map(t => (
            <button
              key={t.id}
              className={`${styles.themeOption} ${theme === t.id ? styles.active : ''}`}
              onClick={() => {
                setTheme(t.id);
                setIsOpen(false);
              }}
            >
              {t.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
