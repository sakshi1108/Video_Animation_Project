/**
 * Video 1, Scene 3: Pipeline Flow
 * Shows the six stages of a data pipeline
 * Most reusable pattern - foundational animation
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Line} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {typography} from '../../shared/design-system/typography';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';
import {createPipelineStage} from '../../shared/components/PipelineStage';

export default makeScene2D(function* (view) {
  // Set background
  view.fill(colors.bgDark);
  
  // Pipeline stages configuration
  const stages = [
    {id: 'capture', label: 'CAPTURE', icon: 'funnel', x: 200, color: colors.layerIngestion},
    {id: 'move', label: 'MOVE', icon: 'arrow', x: 500, color: colors.layerIngestion},
    {id: 'store', label: 'STORE', icon: 'database', x: 800, color: colors.layerStorage},
    {id: 'transform', label: 'TRANSFORM', icon: 'gear', x: 1100, color: colors.layerTransform},
    {id: 'serve', label: 'SERVE', icon: 'distribution', x: 1400, color: colors.layerServing},
    {id: 'consume', label: 'CONSUME', icon: 'dashboard', x: 1700, color: colors.layerConsumption},
  ];
  
  // Create stage elements
  const stageElements = stages.map((stage) => {
    const stageX = stage.x - dimensions.centerX; // Center offset
    const element = createPipelineStage(view, {
      label: stage.label,
      x: stageX,
      y: 0,
      color: stage.color,
    });
    return {...element, x: stageX};
  });
  
  // Staggered entrance animation
  for (let i = 0; i < stageElements.length; i++) {
    const element = stageElements[i];
    const appearTime = i * 0.8; // 0.8 seconds apart for better pacing
    
    yield* waitFor(appearTime);
    yield* all(
      element.opacity(1, 0.5, easing.enter),
      element.scale(1, 0.5, easing.overshoot),
    );
  }
  
  yield* waitFor(0.5);
  
  // Add connecting arrows between stages
  const connectionLines: Array<{line: Line, opacity: ReturnType<typeof createSignal<number>>}> = [];
  
  for (let i = 0; i < stageElements.length - 1; i++) {
    const fromStage = stageElements[i];
    const toStage = stageElements[i + 1];
    const lineOpacity = createSignal(0);
    
    // Stage container is 140px wide, 100px high
    // Arrow from right edge of source to left edge of destination
    const startX = fromStage.x + 70; // Right edge (half width)
    const endX = toStage.x - 70; // Left edge (half width)
    
    const line = view.add(
      <Line
        points={[
          {x: startX, y: 0},
          {x: endX, y: 0},
        ]}
        stroke={colors.textSecondary}
        lineWidth={3}
        opacity={lineOpacity}
        endArrow
        arrowSize={10}
      />
    );
    
    connectionLines.push({line, opacity: lineOpacity});
  }
  
  // Animate connection lines appearing
  for (const conn of connectionLines) {
    yield* waitFor(0.15);
    yield* conn.opacity(0.7, 0.3, easing.enter);
  }
  
  // Hold for comprehension
  yield* waitFor(2);
});
