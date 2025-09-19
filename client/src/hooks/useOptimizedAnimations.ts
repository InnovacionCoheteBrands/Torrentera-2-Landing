import { useEffect, useRef, useCallback } from 'react';

interface AnimationConfig {
  elements: Array<{
    ref: React.RefObject<HTMLElement>;
    type: 'float' | 'parallax' | 'magnetic';
    options?: {
      speed?: number;
      intensity?: number;
      threshold?: number;
    };
  }>;
}

export function useOptimizedAnimations(config: AnimationConfig) {
  const animationFrame = useRef<number>();
  const isReducedMotion = useRef(false);

  // Check for reduced motion preference
  useEffect(() => {
    isReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Consolidated animation loop
  const animationLoop = useCallback(() => {
    if (isReducedMotion.current) return;

    const time = Date.now() * 0.001;
    const scrollY = window.scrollY;

    config.elements.forEach((element, index) => {
      const { ref, type, options = {} } = element;
      if (!ref.current) return;

      switch (type) {
        case 'float':
          const floatY = Math.sin(time + index * 0.5) * (options.intensity || 8);
          const floatX = Math.cos(time * 0.8 + index * 0.3) * (options.intensity || 4);
          ref.current.style.transform = `translateY(${floatY}px) translateX(${floatX}px) translateZ(0)`;
          break;

        case 'parallax':
          const speed = options.speed || 0.5;
          ref.current.style.transform = `translateY(${scrollY * speed}px)`;
          break;

        case 'magnetic':
          // Magnetic effect is handled by mouse events, not in the loop
          break;
      }
    });

    animationFrame.current = requestAnimationFrame(animationLoop);
  }, [config.elements]);

  // Start animation loop
  useEffect(() => {
    if (!isReducedMotion.current) {
      animationLoop();
    }

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [animationLoop]);

  // Magnetic effect handler
  const handleMagneticEffect = useCallback((
    event: MouseEvent, 
    elementRef: React.RefObject<HTMLElement>,
    options: { radius?: number; strength?: number } = {}
  ) => {
    if (isReducedMotion.current || !elementRef.current) return;

    const { radius = 100, strength = 0.15 } = options;
    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance < radius) {
      const magneticStrength = (radius - distance) / radius;
      const magneticX = deltaX * magneticStrength * strength;
      const magneticY = deltaY * magneticStrength * strength;
      
      elementRef.current.style.transform = `translate(${magneticX}px, ${magneticY}px)`;
    } else {
      elementRef.current.style.transform = 'translate(0px, 0px)';
    }
  }, []);

  return { handleMagneticEffect };
}