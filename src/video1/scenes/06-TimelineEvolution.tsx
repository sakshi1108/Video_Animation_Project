/**
 * Video 1, Scene 6: Timeline Evolution
 * Shows historical evolution of data infrastructure
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Line, Rect, Txt, Circle} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  // Timeline track
  const timelineY = dimensions.height * 0.7;
  const timelineStartX = dimensions.width * 0.1;
  const timelineEndX = dimensions.width * 0.9;
  const timelineLength = timelineEndX - timelineStartX;
  
  const timelineOpacity = createSignal(0);
  const timeline = view.add(
    <Line
      points={[
        {x: timelineStartX - dimensions.centerX, y: timelineY - dimensions.centerY},
        {x: timelineEndX - dimensions.centerX, y: timelineY - dimensions.centerY},
      ]}
      stroke={colors.textPrimary}
      lineWidth={4}
      opacity={timelineOpacity}
    />
  );
  
  // Draw timeline
  yield* timelineOpacity(1, 0.5, easing.enter);
  
  // Era markers
  const eras = [
    {year: 2010, label: 'Warehouse-Centric', color: colors.textMuted, x: 0.15},
    {year: 2015, label: 'Data Lake Era', color: colors.secondary, x: 0.35},
    {year: 2018, label: 'Modern Data Stack', color: colors.primary, x: 0.55},
    {year: 2020, label: 'Lakehouse', color: colors.lakehouse, x: 0.75},
  ];
  
  const eraElements = eras.map((era) => {
    const markerX = timelineStartX + timelineLength * era.x - dimensions.centerX;
    const markerY = timelineY - dimensions.centerY;
    
    const opacity = createSignal(0);
    const scale = createSignal(0);
    
    // Marker line
    const marker = view.add(
      <Line
        points={[
          {x: markerX, y: markerY},
          {x: markerX, y: markerY - 60},
        ]}
        stroke={era.color}
        lineWidth={3}
        opacity={opacity}
      />
    );
    
    // Era icon (simplified circle)
    const icon = view.add(
      <Circle
        width={100}
        height={100}
        fill={era.color}
        x={markerX}
        y={markerY - 120}
        opacity={opacity}
        scale={scale}
      />
    );
    
    // Year label
    const yearLabel = view.add(
      <Txt
        text={era.year.toString()}
        fontSize={16}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={700}
        x={markerX}
        y={markerY + 30}
        opacity={opacity}
      />
    );
    
    // Era label positioned above icon with proper spacing (30px minimum)
    // Icon center at markerY - 120, height 100, so top edge at markerY - 170
    // Label at markerY - 170 - 30 = markerY - 200 (30px spacing + icon half-height)
    const eraLabel = view.add(
      <Txt
        text={era.label}
        fontSize={14}
        fill={colors.textSecondary}
        fontFamily="Inter"
        x={markerX}
        y={markerY - 230}
        opacity={opacity}
      />
    );
    
    return {opacity, scale, marker, icon, yearLabel, eraLabel};
  });
  
  // Animate eras appearing
  for (let i = 0; i < eraElements.length; i++) {
    const element = eraElements[i];
    yield* waitFor(0.8);
    yield* all(
      element.opacity(1, 0.5, easing.enter),
      element.scale(1, 0.5, easing.overshoot),
    );
  }
  
  // Hold
  yield* waitFor(2);
});
