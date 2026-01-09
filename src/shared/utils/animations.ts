/**
 * Animation utility functions
 * Common patterns for animations
 */

import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {Signal} from '@motion-canvas/core';
import {easing} from '../design-system/easing';

/**
 * Staggered entrance animation for multiple elements
 */
export function* staggeredEntrance<T extends {opacity: Signal<number>, scale: Signal<number>}>(
  elements: T[],
  staggerDelay: number = 0.04, // 40ms between elements
  duration: number = 0.35       // 350ms per element
): ThreadGenerator {
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    yield* waitFor(staggerDelay * i);
    yield* all(
      element.opacity(1, duration, easing.enter),
      element.scale(1, duration, easing.overshoot),
    );
  }
}

/**
 * Radial burst animation - elements spread from center
 */
export function* radialBurst(
  positions: Signal<{x: number, y: number}>[],
  center: {x: number, y: number},
  radius: number,
  duration: number = 0.5
): ThreadGenerator {
  const angleStep = (2 * Math.PI) / positions.length;
  
  yield* all(
    ...positions.map((position, index) => {
      const angle = index * angleStep;
      const endX = center.x + Math.cos(angle) * radius;
      const endY = center.y + Math.sin(angle) * radius;
      
      return all(
        position.x(endX, duration, easing.enter),
        position.y(endY, duration, easing.enter),
      );
    })
  );
}

/**
 * Sequential reveal - one element after another
 */
export function* sequentialReveal<T extends {opacity: Signal<number>}>(
  elements: T[],
  delay: number = 0.2,    // 200ms between elements
  duration: number = 0.3  // 300ms fade in
): ThreadGenerator {
  for (const element of elements) {
    yield* waitFor(delay);
    yield* element.opacity(1, duration, easing.enter);
  }
}

/**
 * Pulse animation
 */
export function* pulse(
  scale: Signal<number>,
  cycles: number = 3,
  duration: number = 0.3
): ThreadGenerator {
  for (let i = 0; i < cycles; i++) {
    yield* scale(1.1, duration / 2, easing.enter);
    yield* scale(1, duration / 2, easing.exit);
  }
}
