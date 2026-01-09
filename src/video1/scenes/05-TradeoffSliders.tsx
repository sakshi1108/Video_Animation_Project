/**
 * Video 1, Scene 5: Trade-off Sliders
 * Shows how tool choices involve trade-offs
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Line} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  const sliders = [
    {leftLabel: 'COST', rightLabel: 'SPEED', leftColor: colors.statusHealthy, rightColor: colors.statusFailure},
    {leftLabel: 'FLEXIBILITY', rightLabel: 'STRUCTURE', leftColor: colors.accentPurple, rightColor: colors.primary},
    {leftLabel: 'BATCH', rightLabel: 'REAL-TIME', leftColor: colors.accentTeal, rightColor: colors.secondary},
    {leftLabel: 'SIMPLE', rightLabel: 'POWERFUL', leftColor: colors.primary, rightColor: colors.accentPurple},
  ];
  
  const sliderElements = sliders.map((slider, index) => {
    const trackWidth = 400;
    const thumbPosition = createSignal(0.2); // Start at 20%
    const opacity = createSignal(0);
    const y = (index - 1.5) * 120; // Vertical spacing
    
    // Track
    const track = view.add(
      <Rect
        width={trackWidth}
        height={8}
        fill={colors.bgCard}
        x={0}
        y={y}
        opacity={opacity}
        radius={4}
      />
    );
    
    // Gradient track (simplified - solid colors)
    const leftTrack = view.add(
      <Rect
        width={trackWidth / 2}
        height={8}
        fill={slider.leftColor}
        x={-trackWidth / 4}
        y={y}
        opacity={opacity}
        radius={4}
      />
    );
    
    const rightTrack = view.add(
      <Rect
        width={trackWidth / 2}
        height={8}
        fill={slider.rightColor}
        x={trackWidth / 4}
        y={y}
        opacity={opacity}
        radius={4}
      />
    );
    
    // Thumb
    const thumb = view.add(
      <Circle
        width={24}
        height={24}
        fill={colors.textPrimary}
        x={() => -trackWidth / 2 + trackWidth * thumbPosition()}
        y={y}
        opacity={opacity}
      />
    );
    
    // Labels positioned above track with proper spacing (30px minimum)
    // Track center at y, height 8, so top edge at y-4
    // Label at y - 4 - 30 = y - 34 (30px spacing + track half-height)
    const leftLabel = view.add(
      <Txt
        text={slider.leftLabel}
        fontSize={14}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={600}
        x={-trackWidth / 2 - 20}
        y={y - 35}
        opacity={opacity}
      />
    );
    
    const rightLabel = view.add(
      <Txt
        text={slider.rightLabel}
        fontSize={14}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={600}
        x={trackWidth / 2 + 20}
        y={y - 35}
        opacity={opacity}
      />
    );
    
    return {opacity, thumbPosition, thumb};
  });
  
  // Staggered entrance
  for (let i = 0; i < sliderElements.length; i++) {
    const element = sliderElements[i];
    yield* waitFor(i * 0.2);
    yield* element.opacity(1, 0.5, easing.enter);
  }
  
  yield* waitFor(0.5);
  
  // Animate to "speed optimized" (80%)
  yield* all(
    ...sliderElements.map(el => el.thumbPosition(0.8, 0.8, easing.default))
  );
  
  yield* waitFor(0.5);
  
  // Animate to "cost optimized" (20%)
  yield* all(
    ...sliderElements.map(el => el.thumbPosition(0.2, 0.8, easing.default))
  );
  
  // Hold
  yield* waitFor(1);
});
