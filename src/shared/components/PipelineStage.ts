/**
 * PipelineStage Component
 * Single stage in a data pipeline
 * Used in Video 1: Pipeline Flow
 */

import {Rect, Txt} from '@motion-canvas/2d';
import {createSignal, Signal} from '@motion-canvas/core';
import {colors} from '../design-system/colors';
import {typography} from '../design-system/typography';

export interface PipelineStageProps {
  label: string;
  icon?: string; // Icon name (for future icon system)
  x: number;
  y?: number;
  color?: string;
  width?: number;
  height?: number;
}

export interface PipelineStageResult {
  container: Rect;
  label: Txt;
  opacity: Signal<number>;
  scale: Signal<number>;
}

/**
 * Create a pipeline stage element
 */
export function createPipelineStage(
  view: any,
  props: PipelineStageProps
): PipelineStageResult {
  const {
    label,
    x,
    y = 0,
    color = colors.bgCard,
    width = 140,
    height = 100,
  } = props;
  
  const opacity = createSignal(0);
  const scale = createSignal(0.5);
  
  const container = view.add(
    <Rect
      width={width}
      height={height}
      fill={color}
      radius={8}
      x={x}
      y={y}
      opacity={opacity}
      scale={scale}
    />
  );
  
  const labelText = view.add(
    <Txt
      text={label}
      fontSize={14}
      fill={colors.textPrimary}
      fontFamily={typography.body.fontFamily}
      fontWeight={typography.body.fontWeight}
      x={x}
      y={y + 30}
      opacity={opacity}
    />
  );
  
  return {
    container,
    label: labelText,
    opacity,
    scale,
  };
}
