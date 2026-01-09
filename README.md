# SG Animations
## Animation Videos for Data Engineering Course

This project contains animation videos created with Motion Canvas for the Data Engineering course.

## Project Structure

```
sg_animations/
├── src/
│   ├── shared/              # Shared utilities and components
│   │   ├── design-system/   # Colors, typography, easing
│   │   ├── components/       # Reusable components
│   │   └── utils/           # Helper functions
│   ├── video1/              # Video 1: Modern Data Stack
│   ├── video2/              # Video 2: Cloud Regions
│   ├── video3/              # Video 3: Storage Types
│   └── video4/              # Video 4: File Formats
├── public/                  # Static assets (icons, fonts)
└── output/                  # Rendered videos
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens Motion Canvas editor in browser for preview and editing.

### Render Videos

```bash
# Render specific scene
npm run render -- src/video1/scenes/03-PipelineFlow.ts

# Render all scenes in a project
npm run render -- src/video1/project.ts
```

## Videos

- **Video 1:** The Modern Data Stack Explained (7 animations)
- **Video 2:** Cloud Regions and Reliability (7 animations)
- **Video 3:** Data Lake, Warehouse, or Database? (9 animations)
- **Video 4:** File Formats: The Trade-offs (6 animations)

## Documentation

See planning documents in parent directory:
- `MOTION_CANVAS_SETUP.md` - Setup guide
- `VIDEO_PRODUCTION_PLAN.md` - Master plan
- `QUICK_START_GUIDE.md` - Quick start
- `COMPONENT_LIBRARY_SPEC.md` - Component specifications

## Technology

- **Framework:** Motion Canvas 3.0
- **Language:** TypeScript
- **Resolution:** 1920×1080 (16:9)
- **Frame Rate:** 30fps
- **Output:** MP4 (H.264)

## Design Rules

### 🚨 CRITICAL: No Overlaps

**Text and objects must NEVER overlap.** This is a hard requirement.

- Minimum spacing: 20px (text-to-text), 30px (text-to-object), 40px (object-to-object)
- All text must be positioned outside object bounds
- Use helper functions in `src/shared/utils/overlap.ts` to prevent overlaps

See `DESIGN_RULES.md` for complete guidelines.
