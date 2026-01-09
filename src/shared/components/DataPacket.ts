/**
 * DataPacket Component
 * Animated data packet moving along a path
 * Used in 15+ animations across all videos
 */

import {Circle, Line} from '@motion-canvas/2d';
import {createSignal, all, ThreadGenerator} from '@motion-canvas/core';
import {Vector2, Signal} from '@motion-canvas/core';
import {easing} from '../design-system/easing';
import {colors} from '../design-system/colors';

export interface DataPacketProps {
  startPos: Vector2;
  endPos: Vector2;
  color?: string;
  size?: number;
  trail?: boolean;
  duration?: number;
}

export interface DataPacketResult {
  packet: Circle;
  trailLine?: Line;
  position: Signal<Vector2>;
}

/**
 * Create an animated data packet
 */
export function* createDataPacket(
  view: any,
  props: DataPacketProps
): Generator<ThreadGenerator, DataPacketResult> {
  const {
    startPos,
    endPos,
    color = colors.dataStructured,
    size = 8,
    trail = false,
    duration = 1,
  } = props;
  
  // Position signal
  const position = createSignal(startPos);
  
  // Create packet circle
  const packet = view.add(
    <Circle
      width={size * 2}
      height={size * 2}
      fill={color}
      position={position}
    />
  );
  
  // Optional trail line
  let trailLine: Line | null = null;
  if (trail) {
    const trailStart = createSignal(startPos);
    trailLine = view.add(
      <Line
        points={() => [trailStart(), position()]}
        stroke={color}
        lineWidth={2}
        opacity={0.5}
      />
    );
  }
  
  // Animate movement
  yield* position(endPos, duration, easing.enter);
  
  return {packet, trailLine, position};
}
