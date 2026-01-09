/**
 * Easing functions for animations
 * Based on Animation First Principles
 */

import {easeInOutCubic, easeOutCubic, easeInCubic} from '@motion-canvas/core';

export const easing = {
  // Default easing (Material Design standard)
  default: easeInOutCubic,
  
  // Enter animations (ease-out: starts fast, ends slow)
  enter: easeOutCubic,
  
  // Exit animations (ease-in: starts slow, ends fast)
  exit: easeInCubic,
  
  // Overshoot (playful pop entrance)
  overshoot: (t: number): number => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0
      ? 0
      : t === 1
      ? 1
      : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
  
  // Bounce (energetic)
  bounce: (t: number): number => {
    const n1 = 7.5625;
    const d1 = 2.75;
    
    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  },
};
