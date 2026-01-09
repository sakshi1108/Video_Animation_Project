/**
 * Overlap Detection and Prevention Utilities
 * Ensures text and objects never overlap
 */

import {Vector2} from '@motion-canvas/core';

/**
 * Rectangle bounds
 */
export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Check if two rectangles overlap
 */
export function checkOverlap(rect1: Bounds, rect2: Bounds): boolean {
  return !(
    rect1.x + rect1.width < rect2.x ||
    rect2.x + rect2.width < rect1.x ||
    rect1.y + rect1.height < rect2.y ||
    rect2.y + rect2.height < rect1.y
  );
}

/**
 * Check if a point is within a rectangle
 */
export function pointInBounds(point: Vector2, bounds: Bounds): boolean {
  return (
    point.x >= bounds.x &&
    point.x <= bounds.x + bounds.width &&
    point.y >= bounds.y &&
    point.y <= bounds.y + bounds.height
  );
}

/**
 * Calculate minimum spacing needed to avoid overlap
 */
export function calculateMinSpacing(rect1: Bounds, rect2: Bounds): number {
  const horizontalGap = Math.max(
    rect1.x - (rect2.x + rect2.width),
    rect2.x - (rect1.x + rect1.width)
  );
  
  const verticalGap = Math.max(
    rect1.y - (rect2.y + rect2.height),
    rect2.y - (rect1.y + rect1.height)
  );
  
  return Math.max(horizontalGap, verticalGap);
}

/**
 * Calculate safe position for label relative to object
 */
export function calculateLabelPosition(
  objectX: number,
  objectY: number,
  objectWidth: number,
  objectHeight: number,
  labelPosition: 'top' | 'bottom' | 'left' | 'right',
  spacing: number = 30
): Vector2 {
  switch (labelPosition) {
    case 'top':
      return new Vector2(objectX, objectY - objectHeight / 2 - spacing);
    case 'bottom':
      return new Vector2(objectX, objectY + objectHeight / 2 + spacing);
    case 'left':
      return new Vector2(objectX - objectWidth / 2 - spacing, objectY);
    case 'right':
      return new Vector2(objectX + objectWidth / 2 + spacing, objectY);
  }
}

/**
 * Get bounds of an element (for overlap checking)
 */
export function getElementBounds(
  x: number,
  y: number,
  width: number,
  height: number
): Bounds {
  return {
    x: x - width / 2,
    y: y - height / 2,
    width,
    height,
  };
}

/**
 * Find non-overlapping position for a new element
 * Given existing elements and their bounds
 */
export function findNonOverlappingPosition(
  newElementSize: {width: number, height: number},
  existingElements: Bounds[],
  preferredPosition: Vector2,
  minSpacing: number = 40
): Vector2 {
  let position = preferredPosition;
  let attempts = 0;
  const maxAttempts = 100;
  
  while (attempts < maxAttempts) {
    const newBounds = getElementBounds(
      position.x,
      position.y,
      newElementSize.width,
      newElementSize.height
    );
    
    // Check if this position overlaps with any existing element
    const overlaps = existingElements.some(existing =>
      checkOverlap(newBounds, {
        x: existing.x - minSpacing,
        y: existing.y - minSpacing,
        width: existing.width + minSpacing * 2,
        height: existing.height + minSpacing * 2,
      })
    );
    
    if (!overlaps) {
      return position;
    }
    
    // Try a slightly offset position
    const angle = (attempts / maxAttempts) * Math.PI * 2;
    const radius = minSpacing * (1 + attempts / 10);
    position = new Vector2(
      preferredPosition.x + Math.cos(angle) * radius,
      preferredPosition.y + Math.sin(angle) * radius
    );
    
    attempts++;
  }
  
  // Fallback: return original position (shouldn't happen in practice)
  return preferredPosition;
}

/**
 * Validate that all elements in a layout don't overlap
 */
export function validateLayout(elements: Bounds[], minSpacing: number = 40): {
  valid: boolean;
  violations: Array<{element1: number, element2: number}>;
} {
  const violations: Array<{element1: number, element2: number}> = [];
  
  for (let i = 0; i < elements.length; i++) {
    for (let j = i + 1; j < elements.length; j++) {
      const spacing = calculateMinSpacing(elements[i], elements[j]);
      if (spacing < minSpacing) {
        violations.push({element1: i, element2: j});
      }
    }
  }
  
  return {
    valid: violations.length === 0,
    violations,
  };
}

/**
 * Minimum spacing constants
 */
export const MIN_SPACING = {
  textToText: 20,
  textToObject: 30,
  objectToObject: 40,
  majorElements: 60,
  sectionSeparators: 80,
} as const;
