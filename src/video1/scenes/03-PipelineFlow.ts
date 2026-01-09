/**
 * Video 1, Scene 3: Pipeline Flow
 * Shows the six stages of a data pipeline
 * Most reusable pattern - foundational animation
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt} from '@motion-canvas/2d';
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
    return createPipelineStage(view, {
      label: stage.label,
      x: stage.x - dimensions.centerX, // Center offset
      y: 0,
      color: stage.color,
    });
  });
  
  // Staggered entrance animation
  for (let i = 0; i < stageElements.length; i++) {
    const element = stageElements[i];
    const appearTime = i * 1; // 1 second apart
    
    yield* waitFor(appearTime);
    yield* all(
      element.opacity(1, 0.5, easing.enter),
      element.scale(1, 0.5, easing.overshoot),
    );
  }
  
  // Hold for comprehension
  yield* waitFor(2);
});
