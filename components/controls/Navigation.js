'use client';
import { useEffect } from 'react';
import usePresentationStore from '@/lib/store/usePresentationStore';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Navigation.module.css';

export default function Navigation() {
  const { currentSlide, totalSlides, nextSlide, prevSlide } = usePresentationStore();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className={styles.controls}>
      <button 
        className={`${styles.button} ${currentSlide === 0 ? styles.disabled : ''}`}
        onClick={prevSlide}
        disabled={currentSlide === 0}
      >
        <ChevronLeft size={24} />
      </button>
      
      <div className={styles.progress}>
        {currentSlide + 1} / {totalSlides}
      </div>
      
      <button 
        className={`${styles.button} ${currentSlide === totalSlides - 1 ? styles.disabled : ''}`}
        onClick={nextSlide}
        disabled={currentSlide === totalSlides - 1}
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
