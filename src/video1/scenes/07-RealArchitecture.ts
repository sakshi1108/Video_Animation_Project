/**
 * Video 1, Scene 7: Real Architecture Diagram
 * Shows realistic example of how tools connect in actual company stack
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Circle, Line} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  // Layer labels
  const layers = [
    {label: 'SOURCES', y: dimensions.height * 0.15},
    {label: 'INGESTION', y: dimensions.height * 0.35},
    {label: 'STORAGE', y: dimensions.height * 0.55},
    {label: 'TRANSFORM', y: dimensions.height * 0.70},
    {label: 'CONSUMPTION', y: dimensions.height * 0.85},
  ];
  
  const layerLabels = layers.map((layer) => {
    const opacity = createSignal(0);
    
    return view.add(
      <Txt
        text={layer.label}
        fontSize={14}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={600}
        x={dimensions.width * 0.05 - dimensions.centerX}
        y={layer.y - dimensions.centerY}
        opacity={opacity}
      />
    );
  });
  
  // Tools
  const tools = [
    // Sources
    {name: 'Salesforce', x: 0.25, y: 0.15, color: colors.primary},
    {name: 'Stripe', x: 0.40, y: 0.15, color: colors.accentPurple},
    {name: 'GA', x: 0.55, y: 0.15, color: colors.secondary},
    {name: 'MySQL', x: 0.70, y: 0.15, color: colors.primary},
    // Ingestion
    {name: 'Fivetran', x: 0.50, y: 0.35, color: colors.statusHealthy},
    // Storage
    {name: 'S3', x: 0.35, y: 0.55, color: colors.secondary},
    {name: 'Snowflake', x: 0.65, y: 0.55, color: colors.primary},
    // Transform
    {name: 'dbt', x: 0.50, y: 0.70, color: colors.secondary},
    // Consumption
    {name: 'Tableau', x: 0.50, y: 0.85, color: colors.primary},
  ];
  
  const toolElements = tools.map((tool) => {
    const opacity = createSignal(0);
    const scale = createSignal(0.5);
    
    const toolRect = view.add(
      <Rect
        width={120}
        height={60}
        fill={tool.color}
        x={dimensions.width * tool.x - dimensions.centerX}
        y={dimensions.height * tool.y - dimensions.centerY}
        opacity={opacity}
        scale={scale}
        radius={8}
      />
    );
    
    const toolLabel = view.add(
      <Txt
        text={tool.name}
        fontSize={12}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={600}
        x={dimensions.width * tool.x - dimensions.centerX}
        y={dimensions.height * tool.y - dimensions.centerY}
        opacity={opacity}
      />
    );
    
    return {opacity, scale, toolRect, toolLabel};
  });
  
  // Animate layer labels
  yield* all(
    ...layerLabels.map((label, i) => {
      const opacity = createSignal(0);
      label.opacity = opacity;
      return waitFor(i * 0.1).then(opacity(1, 0.3, easing.enter));
    })
  );
  
  yield* waitFor(0.3);
  
  // Animate tools appearing
  for (let i = 0; i < toolElements.length; i++) {
    const element = toolElements[i];
    yield* waitFor(0.15);
    yield* all(
      element.opacity(1, 0.4, easing.enter),
      element.scale(1, 0.4, easing.overshoot),
    );
  }
  
  // Hold
  yield* waitFor(2);
});
