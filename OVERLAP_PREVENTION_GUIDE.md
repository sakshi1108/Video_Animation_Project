# Overlap Prevention Guide
## Quick Reference for Developers

---

## 🚨 CRITICAL RULE

**Text and objects must NEVER overlap.**

---

## Quick Checklist

Before committing any animation code:

- [ ] All text labels are positioned **outside** object bounds
- [ ] Minimum 20px spacing between text elements
- [ ] Minimum 30px spacing between text and objects
- [ ] Minimum 40px spacing between objects
- [ ] No text overlaps with icons, shapes, or graphics
- [ ] Captions are in caption zone (bottom 200px) only

---

## Common Patterns

### Pattern 1: Label Below Object
```typescript
// Object at (x, y) with height = 100
const object = view.add(<Rect y={y} height={100} />);

// Label positioned below with 20px spacing
const label = view.add(
  <Txt 
    y={y + 100/2 + 20}  // object center + half height + spacing
  />
);
```

### Pattern 2: Label Above Object
```typescript
// Label positioned above with 20px spacing
const label = view.add(
  <Txt 
    y={y - 100/2 - 20}  // object center - half height - spacing
  />
);
```

### Pattern 3: Horizontal Row with Labels
```typescript
const spacing = 40; // Minimum object-to-object spacing
const objects = [obj1, obj2, obj3];

objects.forEach((obj, i) => {
  obj.x = startX + i * (objWidth + spacing);
  obj.label.y = obj.y + objHeight/2 + 20; // Below with spacing
});
```

---

## Helper Functions

Use `src/shared/utils/overlap.ts`:

```typescript
import {calculateLabelPosition, checkOverlap, MIN_SPACING} from '../shared/utils/overlap';

// Calculate safe label position
const labelPos = calculateLabelPosition(
  objectX, objectY, objectWidth, objectHeight,
  'bottom', // or 'top', 'left', 'right'
  MIN_SPACING.textToObject // 30px
);

// Check for overlaps
const overlaps = checkOverlap(bounds1, bounds2);
```

---

## Visual Examples

### ✅ CORRECT: Proper Spacing
```
┌─────────┐
│  Icon   │
└─────────┘
    ↓ 20px
  Label
```

### ❌ WRONG: Overlapping
```
┌─────────┐
│  Icon   │
│ Label   │ ← OVERLAPS!
└─────────┘
```

---

## Testing

1. **Visual Check:** Preview animation and verify no overlaps
2. **Code Check:** Use `validateLayout()` function
3. **Spacing Check:** Measure distances between elements

---

*Always verify spacing before committing!*
