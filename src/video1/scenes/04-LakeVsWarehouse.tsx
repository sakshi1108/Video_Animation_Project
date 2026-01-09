/**
 * Video 1, Scene 4: Data Lake vs Data Warehouse
 * Visual metaphor comparing two storage paradigms
 */

import {makeScene2D} from '@motion-canvas/2d';
import {Rect, Txt, Line} from '@motion-canvas/2d';
import {createSignal, all, waitFor, ThreadGenerator} from '@motion-canvas/core';
import {colors} from '../../shared/design-system/colors';
import {easing} from '../../shared/design-system/easing';
import {dimensions} from '../../shared/design-system/spacing';

export default makeScene2D(function* (view) {
  view.fill(colors.bgDark);
  
  // Split screen divider
  const divider = view.add(
    <Line
      points={[
        {x: 0, y: -dimensions.height / 2},
        {x: 0, y: dimensions.height / 2},
      ]}
      stroke={colors.textSecondary}
      lineWidth={2}
      opacity={0.6}
    />
  );
  
  // Left side - Data Lake
  // Label positioned in title safe zone (96px minimum from top)
  const lakeLabel = view.add(
    <Txt
      text="DATA LAKE"
      fontSize={24}
      fill={colors.textPrimary}
      fontFamily="Inter"
      fontWeight={700}
      x={-dimensions.width / 4}
      y={-dimensions.height / 2 + 120}
      opacity={0}
    />
  );
  
  const lakeOpacity = createSignal(0);
  const lake = view.add(
    <Rect
      width={dimensions.width / 2 - 100}
      height={dimensions.height * 0.6}
      fill={colors.lake}
      x={-dimensions.width / 4}
      y={dimensions.height * 0.1}
      opacity={lakeOpacity}
      radius={20}
    />
  );
  
  // Right side - Data Warehouse
  // Label positioned in title safe zone (96px minimum from top)
  const warehouseLabel = view.add(
    <Txt
      text="DATA WAREHOUSE"
      fontSize={24}
      fill={colors.textPrimary}
      fontFamily="Inter"
      fontWeight={700}
      x={dimensions.width / 4}
      y={-dimensions.height / 2 + 120}
      opacity={0}
    />
  );
  
  const warehouseOpacity = createSignal(0);
  const warehouse = view.add(
    <Rect
      width={dimensions.width / 2 - 100}
      height={dimensions.height * 0.6}
      fill={colors.warehouse}
      x={dimensions.width / 4}
      y={dimensions.height * 0.1}
      opacity={warehouseOpacity}
      radius={8}
    />
  );
  
  // Animate labels
  yield* all(
    lakeLabel.opacity(1, 0.5, easing.enter),
    warehouseLabel.opacity(1, 0.5, easing.enter),
  );
  
  yield* waitFor(0.3);
  
  // Animate lake
  yield* lakeOpacity(1, 0.5, easing.enter);
  yield* waitFor(0.5);
  
  // Animate warehouse
  yield* warehouseOpacity(1, 0.5, easing.enter);
  
  // Hold for comprehension
  yield* waitFor(2);
});
