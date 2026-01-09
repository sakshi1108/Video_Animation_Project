/**
 * Video 1, Scene 1: Company Logo Explosion
 * Hook animation - Netflix logo explodes into tool icons
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Circle} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';
import {radialBurst} from '../../shared/utils/animations';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  // Netflix logo (simplified - red rectangle)
  const logoScale = createSignal(1);
  const logoOpacity = createSignal(0);
  
  const logo = view.add(
    <Rect
      width={200}
      height={100}
      fill="#E50914" // Netflix red
      x={dimensions.centerX}
      y={dimensions.centerY}
      scale={logoScale}
      opacity={logoOpacity}
      radius={8}
    />
  );
  
  const logoText = view.add(
    <Txt
      text="NETFLIX"
      fontSize={32}
      fill={colors.textPrimary}
      fontFamily="Inter"
      fontWeight={700}
      x={dimensions.centerX}
      y={dimensions.centerY}
      opacity={logoOpacity}
    />
  );
  
  // Fade in logo
  yield* logoOpacity(1, 0.5, easing.enter);
  yield* waitFor(0.5);
  
  // Zoom into logo
  yield* logoScale(3, 0.5, easing.enter);
  yield* waitFor(0.2);
  
  // Explosion - create tool icons
  const toolCount = 15;
  const toolPositions = Array.from({length: toolCount}, () => ({
    x: createSignal(dimensions.centerX),
    y: createSignal(dimensions.centerY),
    opacity: createSignal(0),
    scale: createSignal(0.5),
  }));
  
  const tools = toolPositions.map((pos, i) => {
    return view.add(
      <Circle
        width={40}
        height={40}
        fill={colors.dataStructured}
        x={pos.x}
        y={pos.y}
        opacity={pos.opacity}
        scale={pos.scale}
      />
    );
  });
  
  // Radial burst animation
  yield* all(
    ...toolPositions.map((pos, i) => {
      const angle = (i / toolCount) * 2 * Math.PI;
      const radius = 300;
      const endX = dimensions.centerX + Math.cos(angle) * radius;
      const endY = dimensions.centerY + Math.sin(angle) * radius;
      
      return all(
        pos.x(endX, 0.5, easing.enter),
        pos.y(endY, 0.5, easing.enter),
        pos.opacity(1, 0.3, easing.enter),
        pos.scale(1, 0.3, easing.overshoot),
      );
    })
  );
  
  // Logo fades out
  yield* all(
    logoOpacity(0, 0.3, easing.exit),
    logoScale(1, 0.3, easing.exit),
  );
  
  // Hold for comprehension
  yield* waitFor(2);
});
