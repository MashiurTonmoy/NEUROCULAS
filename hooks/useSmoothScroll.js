import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useSmoothScroll = () => {
  useEffect(() => {
    // Basic smooth scroll initialization or configuration
    // Could integrate Lenis here if desired, keeping it minimal for now
    ScrollTrigger.defaults({
      toggleActions: 'play pause resume reset',
    });
  }, []);
};
