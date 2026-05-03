import { create } from 'zustand';

const usePresentationStore = create((set) => ({
  currentSlide: 0,
  totalSlides: 0,
  theme: 'premium-dark', // 'premium-dark', 'glass-light', 'cyberpunk'
  
  setTotalSlides: (total) => set({ totalSlides: total }),
  
  nextSlide: () => set((state) => ({
    currentSlide: Math.min(state.currentSlide + 1, state.totalSlides - 1)
  })),
  
  prevSlide: () => set((state) => ({
    currentSlide: Math.max(state.currentSlide - 1, 0)
  })),
  
  goToSlide: (index) => set((state) => ({
    currentSlide: Math.max(0, Math.min(index, state.totalSlides - 1))
  })),
  
  setTheme: (themeName) => set({ theme: themeName })
}));

export default usePresentationStore;
