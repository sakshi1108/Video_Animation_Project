/**
 * Typography system for all videos
 */

export const typography = {
  heading: {
    fontFamily: 'Inter, Helvetica Neue, sans-serif',
    fontWeight: 700,
  },
  body: {
    fontFamily: 'Inter, Helvetica Neue, sans-serif',
    fontWeight: 400,
  },
  label: {
    fontFamily: 'Inter, Helvetica Neue, sans-serif',
    fontWeight: 600,
    fontSize: 12,
    textTransform: 'uppercase' as const,
  },
  code: {
    fontFamily: 'Fira Code, Monaco, monospace',
    fontWeight: 400,
  },
  data: {
    fontFamily: 'Fira Code, Monaco, monospace',
    fontWeight: 400,
  },
  fileSize: {
    fontFamily: 'Inter, sans-serif',
    fontWeight: 700,
    fontSize: 48,
  },
};

// Minimum readable sizes at 1080p
export const fontSizes = {
  caption: 36,      // Minimum 36px, recommended 42-48px
  label: 16,        // Minimum 16px, recommended 18-24px
  headline: 48,     // Minimum 48px, recommended 64-96px
  body: 24,         // Minimum 24px, recommended 28-32px
};
