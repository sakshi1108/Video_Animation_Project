/**
 * Helper utility functions
 */

import {Vector2} from '@motion-canvas/core';

/**
 * Convert milliseconds to seconds
 */
export function msToSeconds(ms: number): number {
  return ms / 1000;
}

/**
 * Convert frames to seconds (at 30fps)
 */
export function framesToSeconds(frames: number, fps: number = 30): number {
  return frames / fps;
}

/**
 * Convert seconds to frames (at 30fps)
 */
export function secondsToFrames(seconds: number, fps: number = 30): number {
  return seconds * fps;
}

/**
 * Calculate stagger delay for N elements over total duration
 */
export function calculateStaggerDelay(
  totalElements: number,
  totalDuration: number
): number {
  return totalDuration / (totalElements - 1);
}

/**
 * Interpolate between two values
 */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

/**
 * Clamp value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Map value from one range to another
 */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * Calculate distance between two points
 */
export function distance(p1: Vector2, p2: Vector2): number {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

/**
 * Calculate angle between two points (in radians)
 */
export function angle(p1: Vector2, p2: Vector2): number {
  return Math.atan2(p2.y - p1.y, p2.x - p1.x);
}
