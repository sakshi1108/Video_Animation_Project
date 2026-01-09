/**
 * Spacing and layout constants
 * Based on Frame Design First Principles
 */

export const spacing = {
  // Safe zones (1920×1080)
  titleSafe: 96,      // 90% - All text must be within
  actionSafe: 67,     // 93% - All visuals within
  
  // Grid system (12 columns × 6 rows)
  columnWidth: 160,
  rowHeight: 180,
  gutter: 20,
  
  // Element spacing
  elementMin: 40,     // Minimum between major elements
  paddingMin: 20,     // Minimum padding inside containers
  clearanceFocal: 100, // Clearance around focal element
  
  // Zones
  headerHeight: 80,
  contentHeight: 800,
  captionHeight: 200,
};

export const dimensions = {
  width: 1920,
  height: 1080,
  centerX: 960,
  centerY: 540,
};
