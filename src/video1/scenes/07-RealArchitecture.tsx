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
  
  const layerLabelElements = layers.map((layer) => {
    const opacity = createSignal(0);
    
    const label = view.add(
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
    
    return {label, opacity};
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
    
    const toolX = dimensions.width * tool.x - dimensions.centerX;
    const toolY = dimensions.height * tool.y - dimensions.centerY;
    
    const toolRect = view.add(
      <Rect
        width={120}
        height={60}
        fill={tool.color}
        x={toolX}
        y={toolY}
        opacity={opacity}
        scale={scale}
        radius={8}
      />
    );
    
    // Label centered inside rectangle (text inside container is acceptable per design rules)
    const toolLabel = view.add(
      <Txt
        text={tool.name}
        fontSize={11}
        fill={colors.textPrimary}
        fontFamily="Inter"
        fontWeight={600}
        x={toolX}
        y={toolY}
        opacity={opacity}
        textAlign="center"
      />
    );
    
    return {opacity, scale, toolRect, toolLabel, x: toolX, y: toolY};
  });
  
  // Animate layer labels
  for (let i = 0; i < layerLabelElements.length; i++) {
    const element = layerLabelElements[i];
    yield* waitFor(i * 0.1);
    yield* element.opacity(1, 0.3, easing.enter);
  }
  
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
  
  yield* waitFor(0.5);
  
  // Add connecting lines to show data flow
  const connections = [
    // Sources to Ingestion
    {from: 0, to: 4}, // Salesforce to Fivetran
    {from: 1, to: 4}, // Stripe to Fivetran
    {from: 2, to: 4}, // GA to Fivetran
    {from: 3, to: 4}, // MySQL to Fivetran
    // Ingestion to Storage
    {from: 4, to: 5}, // Fivetran to S3
    {from: 4, to: 6}, // Fivetran to Snowflake
    // Storage to Transform
    {from: 5, to: 7}, // S3 to dbt
    {from: 6, to: 7}, // Snowflake to dbt
    // Transform to Consumption
    {from: 7, to: 8}, // dbt to Tableau
  ];
  
  const connectionLines = connections.map((conn) => {
    const fromTool = toolElements[conn.from];
    const toTool = toolElements[conn.to];
    const lineOpacity = createSignal(0);
    
    // Calculate line start/end points (bottom of source, top of destination)
    const startY = fromTool.y + 30; // Bottom of source rectangle (height 60 / 2)
    const endY = toTool.y - 30; // Top of destination rectangle
    const midY = (startY + endY) / 2;
    
    const line = view.add(
      <Line
        points={[
          {x: fromTool.x, y: startY},
          {x: fromTool.x, y: midY}, // Vertical segment
          {x: toTool.x, y: midY}, // Horizontal segment
          {x: toTool.x, y: endY}, // Vertical segment to destination
        ]}
        stroke={colors.textSecondary}
        lineWidth={2}
        opacity={lineOpacity}
        endArrow
        arrowSize={8}
      />
    );
    
    return {line, opacity: lineOpacity};
  });
  
  // Animate connection lines appearing
  for (const conn of connectionLines) {
    yield* waitFor(0.1);
    yield* conn.opacity(0.6, 0.3, easing.enter);
  }
  
  // Hold
  yield* waitFor(2);
});
