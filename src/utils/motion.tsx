// This is a simplified motion library inspired by Framer Motion
// For simplicity, we're implementing a basic version that works with CSS transitions

import React, { useEffect, useRef, useState } from 'react';

interface MotionProps {
  children: React.ReactNode;
  initial?: string | object;
  animate?: string | object;
  whileHover?: string | object;
  whileTap?: string | object;
  whileInView?: string | object;
  viewport?: {
    once?: boolean;
    amount?: number;
  };
  variants?: Record<string, any>;
  className?: string;
}

export const motion = {
  div: ({ 
    children, 
    initial, 
    animate, 
    whileHover, 
    whileTap, 
    whileInView,
    viewport = { once: false, amount: 0 },
    variants = {},
    className = '',
    ...props
  }: MotionProps & React.HTMLAttributes<HTMLDivElement>) => {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isTapping, setIsTapping] = useState(false);
    
    // Handle InView detection
    useEffect(() => {
      if (!whileInView) return;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
          
          // If once is true, and we've seen the element, disconnect the observer
          if (viewport.once && entry.isIntersecting) {
            observer.disconnect();
          }
        },
        { threshold: viewport.amount }
      );
      
      if (ref.current) {
        observer.observe(ref.current);
      }
      
      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [whileInView, viewport.once, viewport.amount]);
    
    // Determine which variant to use
    let currentVariant = initial;
    if (inView && whileInView) {
      currentVariant = typeof whileInView === 'string' ? whileInView : 'visible';
    } else if (isTapping && whileTap) {
      currentVariant = typeof whileTap === 'string' ? whileTap : 'tap';
    } else if (isHovering && whileHover) {
      currentVariant = typeof whileHover === 'string' ? whileHover : 'hover';
    } else if (animate) {
      currentVariant = typeof animate === 'string' ? animate : 'animate';
    }
    
    // Get styles from variants
    const getStylesFromVariant = (variantName: string | object) => {
      if (typeof variantName === 'object') return variantName;
      return variants[variantName] || {};
    };
    
    const currentStyles = getStylesFromVariant(currentVariant || '');
    
    // Apply styles based on the current variant
    const style = {
      ...props.style,
      ...currentStyles,
      transition: currentStyles.transition 
        ? `all ${currentStyles.transition.duration || 0.3}s ease-in-out ${currentStyles.transition.delay || 0}s` 
        : undefined,
    };
    
    // Handle animation property conversion to CSS
    if (style.y !== undefined) {
      style.transform = `translateY(${style.y}px) ${style.transform || ''}`;
      delete style.y;
    }
    
    if (style.x !== undefined) {
      style.transform = `translateX(${style.x}px) ${style.transform || ''}`;
      delete style.x;
    }
    
    if (style.scale !== undefined) {
      style.transform = `scale(${style.scale}) ${style.transform || ''}`;
      delete style.scale;
    }
    
    return (
      <div
        ref={ref}
        className={className}
        style={style}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseDown={() => setIsTapping(true)}
        onMouseUp={() => setIsTapping(false)}
        onTouchStart={() => setIsTapping(true)}
        onTouchEnd={() => setIsTapping(false)}
        {...props}
      >
        {children}
      </div>
    );
  },

  a: ({ 
    children, 
    initial, 
    animate, 
    whileHover, 
    whileTap,
    whileInView,
    viewport = { once: false, amount: 0 },
    variants = {},
    className = '',
    ...props
  }: MotionProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const ref = useRef<HTMLAnchorElement>(null);
    const [inView, setInView] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isTapping, setIsTapping] = useState(false);
    
    // Handle InView detection
    useEffect(() => {
      if (!whileInView) return;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
          
          // If once is true, and we've seen the element, disconnect the observer
          if (viewport.once && entry.isIntersecting) {
            observer.disconnect();
          }
        },
        { threshold: viewport.amount }
      );
      
      if (ref.current) {
        observer.observe(ref.current);
      }
      
      return () => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      };
    }, [whileInView, viewport.once, viewport.amount]);
    
    // Determine which variant to use
    let currentVariant = initial;
    if (inView && whileInView) {
      currentVariant = typeof whileInView === 'string' ? whileInView : 'visible';
    } else if (isTapping && whileTap) {
      currentVariant = typeof whileTap === 'string' ? whileTap : 'tap';
    } else if (isHovering && whileHover) {
      currentVariant = typeof whileHover === 'string' ? whileHover : 'hover';
    } else if (animate) {
      currentVariant = typeof animate === 'string' ? animate : 'animate';
    }
    
    // Get styles from variants
    const getStylesFromVariant = (variantName: string | object) => {
      if (typeof variantName === 'object') return variantName;
      return variants[variantName] || {};
    };
    
    const currentStyles = getStylesFromVariant(currentVariant || '');
    
    // Apply styles based on the current variant
    const style = {
      ...props.style,
      ...currentStyles,
      transition: currentStyles.transition 
        ? `all ${currentStyles.transition.duration || 0.3}s ease-in-out ${currentStyles.transition.delay || 0}s` 
        : undefined,
    };
    
    // Handle animation property conversion to CSS
    if (style.y !== undefined) {
      style.transform = `translateY(${style.y}px) ${style.transform || ''}`;
      delete style.y;
    }
    
    if (style.x !== undefined) {
      style.transform = `translateX(${style.x}px) ${style.transform || ''}`;
      delete style.x;
    }
    
    if (style.scale !== undefined) {
      style.transform = `scale(${style.scale}) ${style.transform || ''}`;
      delete style.scale;
    }
    
    return (
      <a
        ref={ref}
        className={className}
        style={style}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseDown={() => setIsTapping(true)}
        onMouseUp={() => setIsTapping(false)}
        onTouchStart={() => setIsTapping(true)}
        onTouchEnd={() => setIsTapping(false)}
        {...props}
      >
        {children}
      </a>
    );
  }
};