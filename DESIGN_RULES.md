# Design Rules for Animations
## Critical Constraints and Guidelines

---

## 🚨 CRITICAL RULE: NO OVERLAPS

### Rule: Text and Objects Must Never Overlap

**This is a hard requirement for all animations.**

#### What This Means:
- **Text elements** (labels, captions, annotations) must never overlap with:
  - Other text elements
  - Visual objects (icons, shapes, graphics)
  - UI elements (buttons, sliders, charts)
  
- **Visual objects** must never overlap with:
  - Text elements
  - Other visual objects (unless intentionally grouped)
  - UI elements

#### Exceptions (Intentional Overlaps):
- **Grouped elements:** Objects that are intentionally part of the same visual group (e.g., icon + label together)
- **Layering:** Background elements can be behind foreground elements (z-index)
- **Transitions:** Brief overlaps during animations are acceptable if they resolve quickly (< 0.2s)

---

## SPACING REQUIREMENTS

### Minimum Spacing Between Elements

| Element Type | Minimum Spacing |
|--------------|----------------|
| Text to Text | 20px |
| Text to Object | 30px |
| Object to Object | 40px |
| Major Elements | 60px |
| Section Separators | 80px |

### Safe Zones (Already Defined)
- **Title Safe:** 96px margins (all text must be within)
- **Action Safe:** 67px margins (all visuals within)
- **Caption Zone:** Bottom 200px (reserved for captions)

---

## TEXT PLACEMENT RULES

### 1. Text Positioning
- Always position text **outside** the bounds of visual objects
- Use consistent offsets:
  - Labels above objects: `y = objectY - objectHeight/2 - 20px`
  - Labels below objects: `y = objectY + objectHeight/2 + 20px`
  - Labels to the left: `x = objectX - objectWidth/2 - 30px`
  - Labels to the right: `x = objectX + objectWidth/2 + 30px`

### 2. Text Hierarchy
- Primary text: Largest, most prominent
- Secondary text: Medium size, supporting role
- Tertiary text: Smallest, least prominent
- **Never stack text of different hierarchies without clear separation**

### 3. Text Backgrounds
- Use semi-transparent backgrounds for text over complex visuals
- Background opacity: 0.8-0.9 for readability
- Padding: Minimum 8px around text

---

## OBJECT PLACEMENT RULES

### 1. Object Positioning
- Use grid system (12 columns × 6 rows)
- Align objects to grid when possible
- Maintain consistent spacing between similar objects

### 2. Object Grouping
- Related objects can be visually grouped
- Group spacing: 20px between grouped items
- Group to group spacing: 60px minimum

### 3. Object Sizing
- Consistent sizes for similar object types
- Icons: 40px, 60px, 80px, 100px (standard sizes)
- Cards/Panels: Minimum 140×100px
- Maintain aspect ratios

---

## ANIMATION-SPECIFIC RULES

### During Animations
1. **Entrance:** Elements should enter into empty space
2. **Movement:** Elements should move along paths that avoid other elements
3. **Exit:** Elements should exit without overlapping remaining elements
4. **Transitions:** Brief overlaps (< 0.2s) during transitions are acceptable

### Staggered Animations
- Ensure staggered elements have enough space
- Calculate spacing: `(totalWidth - sumOfElementWidths) / (elementCount - 1)`
- Minimum spacing: 40px between staggered elements

---

## LAYOUT PATTERNS

### Pattern 1: Horizontal Row
```
[Object1] --40px-- [Object2] --40px-- [Object3]
   ↑                    ↑                    ↑
  Label               Label               Label
  20px                20px                20px
```

### Pattern 2: Vertical Stack
```
[Object1]
   ↓ 20px
[Object2]
   ↓ 20px
[Object3]
```

### Pattern 3: Grid Layout
```
[Object1] --40px-- [Object2] --40px-- [Object3]
   ↓ 40px            ↓ 40px            ↓ 40px
[Object4] --40px-- [Object5] --40px-- [Object6]
```

### Pattern 4: Radial Layout
- Elements arranged in circle
- Minimum angle: 30° between elements
- Labels positioned outside circle
- Label distance: `radius + objectSize/2 + 30px`

---

## CHECKLIST FOR EACH ANIMATION

Before marking any animation complete, verify:

- [ ] No text overlaps with other text
- [ ] No text overlaps with visual objects
- [ ] No visual objects overlap (unless intentionally grouped)
- [ ] All text respects minimum spacing (20px from objects)
- [ ] All objects respect minimum spacing (40px between)
- [ ] Text is within Title Safe zone (96px margins)
- [ ] Visuals are within Action Safe zone (67px margins)
- [ ] Captions are in caption zone (bottom 200px)
- [ ] During animations, elements don't collide
- [ ] Staggered elements have adequate spacing

---

## HELPER FUNCTIONS

Use these utilities to prevent overlaps:

```typescript
// Check if two rectangles overlap
function checkOverlap(
  rect1: {x: number, y: number, width: number, height: number},
  rect2: {x: number, y: number, width: number, height: number}
): boolean {
  return !(
    rect1.x + rect1.width < rect2.x ||
    rect2.x + rect2.width < rect1.x ||
    rect1.y + rect1.height < rect2.y ||
    rect2.y + rect2.height < rect1.y
  );
}

// Calculate safe position for label
function calculateLabelPosition(
  objectX: number,
  objectY: number,
  objectWidth: number,
  objectHeight: number,
  labelPosition: 'top' | 'bottom' | 'left' | 'right',
  spacing: number = 30
): {x: number, y: number} {
  switch (labelPosition) {
    case 'top':
      return {x: objectX, y: objectY - objectHeight/2 - spacing};
    case 'bottom':
      return {x: objectX, y: objectY + objectHeight/2 + spacing};
    case 'left':
      return {x: objectX - objectWidth/2 - spacing, y: objectY};
    case 'right':
      return {x: objectX + objectWidth/2 + spacing, y: objectY};
  }
}
```

---

## COMMON VIOLATIONS TO AVOID

❌ **Don't:**
- Place text directly on top of icons
- Stack labels without spacing
- Overlap tooltips with content
- Put captions in the middle of the screen
- Let animated elements collide
- Crowd elements in corners

✅ **Do:**
- Use consistent spacing
- Position labels outside object bounds
- Reserve caption zone for captions only
- Plan layout before animating
- Test spacing at different screen sizes
- Use grid system for alignment

---

## EXAMPLES

### ❌ Bad: Overlapping Text and Object
```
[Icon]
Label (overlapping icon)
```

### ✅ Good: Proper Spacing
```
Label
  ↓ 20px
[Icon]
```

### ❌ Bad: Crowded Elements
```
[Obj1][Obj2][Obj3]  (no spacing)
```

### ✅ Good: Adequate Spacing
```
[Obj1] --40px-- [Obj2] --40px-- [Obj3]
```

---

## ENFORCEMENT

- **Code Review:** Check all new animations for overlap violations
- **Visual Testing:** Preview each animation and verify spacing
- **Automated Checks:** Use helper functions to detect overlaps (future enhancement)

---

*This rule is non-negotiable. All animations must comply.*
