/**
 * Video 1, Scene 2: Data Sources Generation
 * Shows diverse data sources continuously generating data
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Circle, Rect, Txt} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';
import {staggeredEntrance} from '../../shared/utils/animations';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  // Data source icons (simplified)
  const sources = [
    {label: 'Smartphone', x: dimensions.width * 0.15, color: colors.dataStructured},
    {label: 'IoT Sensor', x: dimensions.width * 0.30, color: colors.dataSemiStructured},
    {label: 'Browser', x: dimensions.width * 0.50, color: colors.dataUnstructured},
    {label: 'POS Terminal', x: dimensions.width * 0.70, color: colors.dataStructured},
    {label: 'Truck GPS', x: dimensions.width * 0.85, color: colors.dataSemiStructured},
  ];
  
  const sourceElements = sources.map((source) => {
    const opacity = createSignal(0);
    const scale = createSignal(0.5);
    const pulseScale = createSignal(1);
    
    const icon = view.add(
      <Rect
        width={80}
        height={80}
        fill={source.color}
        x={source.x - dimensions.centerX}
        y={0}
        opacity={opacity}
        scale={scale}
        radius={8}
      />
    );
    
    // Label positioned below icon with proper spacing (30px minimum)
    // Icon center at y=0, height=80, so bottom edge at y=40
    // Label at y=40 + 30px spacing = y=70
    const label = view.add(
      <Txt
        text={source.label}
        fontSize={12}
        fill={colors.textSecondary}
        fontFamily="Inter"
        x={source.x - dimensions.centerX}
        y={70}
        opacity={opacity}
      />
    );
    
    return {opacity, scale, pulseScale, icon, label};
  });
  
  // Staggered entrance
  yield* staggeredEntrance(sourceElements, 0.06, 0.3);
  
  // Continuous pulse animation
  for (let i = 0; i < 3; i++) {
    yield* waitFor(0.5);
    yield* all(
      ...sourceElements.map(el => 
        el.pulseScale(1.1, 0.15, easing.enter).then(1, 0.15, easing.exit)
      )
    );
  }
  
  // Hold
  yield* waitFor(1);
});
