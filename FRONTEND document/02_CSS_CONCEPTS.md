# CSS Concepts Used in SmartRecipeBook Frontend

## Overview
The SmartRecipeBook frontend uses CSS for styling and layout. The project uses utility-first CSS classes combined with custom CSS files for component-specific styling.

---

## 1. **CSS Variables (Custom Properties)**

### Root Variables Definition
```css
:root {
  --primary: #198754;
  --primary-hover: #146c43;
  --secondary: #d97706;
  --secondary-hover: #b45309;
  --background: #fdfbf7;
  --card-bg: #ffffff;
  --text-main: #1f2937;
  --text-muted: #6b7280;
  --border: #e5e7eb;
  --danger: #ef4444;
  --font-sans: 'Inter', sans-serif;
  --font-heading: 'Playfair Display', serif;
  --radius: 8px;
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}
```

**Concepts:**
- CSS Custom Properties for theming
- Color palette management
- Font family definitions
- Shadow definitions
- Border radius standardization

---

## 2. **Box Model**

### Box Sizing
```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

**Concepts:**
- `box-sizing: border-box` - Includes padding and border in width/height
- Universal selector reset
- Margin and padding reset

### Padding and Margin
```css
.card {
  padding: 1.5rem;
  margin-bottom: 2rem;
}

.container {
  padding: 0 1rem;
  margin: 0 auto;
}
```

**Concepts:**
- Padding for internal spacing
- Margin for external spacing
- Responsive spacing values

---

## 3. **Flexbox Layout**

### Flex Container
```css
.flex {
  display: flex;
}

.flex-col {
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.justify-center {
  justify-content: center;
}

.gap-1 { gap: 0.25rem; }
.gap-2 { gap: 0.5rem; }
.gap-4 { gap: 1rem; }
.gap-8 { gap: 2rem; }
```

**Concepts:**
- `display: flex` - Flexbox layout
- `flex-direction` - Row or column layout
- `align-items` - Cross-axis alignment
- `justify-content` - Main-axis alignment
- `gap` - Space between flex items

### Flex Item Properties
```css
.flex-1 {
  flex: 1;
}

.flex-shrink-0 {
  flex-shrink: 0;
}
```

**Concepts:**
- `flex: 1` - Equal distribution
- `flex-shrink: 0` - Prevent shrinking

---

## 4. **CSS Grid Layout**

### Grid Container
```css
.grid {
  display: grid;
  gap: 2rem;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-4 {
  grid-template-columns: repeat(4, 1fr);
}
```

**Concepts:**
- `display: grid` - Grid layout
- `grid-template-columns` - Column definition
- `repeat()` - Repeat pattern
- `1fr` - Fractional unit
- `gap` - Space between grid items

### Grid Spanning
```css
.grid-column-span-2 {
  grid-column: span 2;
}

.grid-column-span-3 {
  grid-column: span 3;
}
```

**Concept:** `grid-column: span` - Span multiple columns

---

## 5. **Responsive Design**

### Media Queries
```css
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 1fr;
  }
  
  .hidden-mobile {
    display: none;
  }
}
```

**Concepts:**
- Mobile-first approach
- Breakpoint at 768px
- Responsive grid collapse
- Hide elements on mobile

### Responsive Typography
```css
h1 {
  font-size: 3.5rem;
}

@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }
}
```

**Concept:** Responsive font sizes

---

## 6. **Typography**

### Font Families
```css
body {
  font-family: var(--font-sans);
  background-color: var(--background);
  color: var(--text-main);
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  color: var(--text-main);
  line-height: 1.2;
  margin-bottom: 1rem;
}
```

**Concepts:**
- Font family assignment
- Line height for readability
- Margin for spacing
- Color inheritance

### Font Weights
```css
.font-bold {
  font-weight: 700;
}

.font-semibold {
  font-weight: 600;
}

.font-medium {
  font-weight: 500;
}
```

**Concept:** Font weight variations

---

## 7. **Button Styles**

### Button Base
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1rem;
  border-radius: var(--radius);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
  font-size: 0.95rem;
}
```

**Concepts:**
- Flexbox for centering
- Padding for size
- Border radius for shape
- Transition for smooth effects
- Cursor pointer for interactivity

### Button Variants
```css
.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.btn-secondary {
  background-color: var(--secondary);
  color: white;
}

.btn-outline {
  background-color: transparent;
  border: 1px solid var(--border);
  color: var(--text-main);
}

.btn-outline:hover {
  background-color: #f3f4f6;
  border-color: #d1d5db;
}

.btn-ghost {
  background-color: transparent;
  color: var(--text-muted);
}

.btn-ghost:hover {
  background-color: rgba(0,0,0,0.05);
  color: var(--text-main);
}

.btn-danger {
  color: var(--danger);
  background: transparent;
}

.btn-danger:hover {
  background: rgba(239, 68, 68, 0.1);
}
```

**Concepts:**
- Color variants
- Hover states
- Transparent backgrounds
- Border styling

### Button Sizes
```css
.btn-lg {
  padding: 0.75rem 1.5rem;
  font-size: 1.1rem;
}

.btn-sm {
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
}

.btn-icon {
  padding: 0.5rem;
  border-radius: 50%;
}
```

**Concepts:**
- Size variations
- Circular icon buttons

---

## 8. **Card Component**

### Card Base
```css
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

**Concepts:**
- Background color
- Border styling
- Box shadow
- Hover effects
- Transform for elevation

### Card Sections
```css
.card-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.card-body {
  padding: 1.5rem;
}
```

**Concepts:**
- Semantic card sections
- Padding consistency
- Border separation

---

## 9. **Form Elements**

### Input Styling
```css
.input, .textarea, .select {
  width: 100%;
  padding: 0.625rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-family: var(--font-sans);
  font-size: 0.95rem;
  margin-bottom: 1rem;
  background: #fff;
}

.input:focus, .textarea:focus, .select:focus {
  outline: 2px solid var(--primary);
  border-color: transparent;
}
```

**Concepts:**
- Full-width inputs
- Consistent padding
- Focus states
- Outline styling

### Label Styling
```css
.label {
  display: block;
  font-weight: 500;
  margin-bottom: 0.25rem;
  font-size: 0.9rem;
}
```

**Concepts:**
- Block display for labels
- Font weight
- Margin for spacing

---

## 10. **Badge Component**

### Badge Base
```css
.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.badge-secondary {
  background-color: #fff7ed;
  color: var(--secondary);
  border: 1px solid #fed7aa;
}

.badge-primary {
  background-color: #ecfdf5;
  color: var(--primary);
  border: 1px solid #a7f3d0;
}
```

**Concepts:**
- Inline-block display
- Pill shape with border-radius
- Text transformation
- Letter spacing
- Color variants

---

## 11. **Hero Section**

### Hero Layout
```css
.hero {
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  margin-bottom: 4rem;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: -1;
}
```

**Concepts:**
- Relative positioning
- Absolute positioning for background
- `inset: 0` - Full coverage
- `object-fit: cover` - Image scaling
- Z-index layering
- Overlay for contrast

### Hero Content
```css
.hero-content {
  max-width: 800px;
  padding: 2rem;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  color: #e5e7eb;
}
```

**Concepts:**
- Max-width constraint
- Large typography
- Text shadow for readability

---

## 12. **Recipe Card**

### Recipe Image
```css
.recipe-img {
  height: 200px;
  width: 100%;
  object-fit: cover;
}
```

**Concept:** `object-fit: cover` - Image scaling

### Recipe Content
```css
.recipe-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.recipe-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--text-main);
}

.recipe-meta {
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  color: var(--text-muted);
  font-size: 0.85rem;
  flex-wrap: wrap;
}

.recipe-meta > div {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
}
```

**Concepts:**
- Flexbox column layout
- Auto margin for spacing
- Border separator
- Icon + text alignment

---

## 13. **Navigation Bar**

### Navbar Styling
```css
.navbar {
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 70px;
  display: flex;
  align-items: center;
}

.nav-link {
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.2s;
}

.nav-link:hover, .nav-link.active {
  color: var(--primary);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.5rem;
}

.logo-icon {
  background-color: var(--primary);
  color: white;
  padding: 0.4rem;
  border-radius: 8px;
  display: flex;
}
```

**Concepts:**
- Fixed positioning
- Backdrop blur for glass effect
- Z-index for layering
- Hover states
- Icon styling

---

## 14. **Grid Layouts**

### Recipes Layout
```css
.recipes-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
}

.filters-card {
  padding: 1rem;
}

.category-list {
  display: grid;
  gap: 0.5rem;
}

.cat-btn {
  text-align: left;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--text-main);
  border-radius: var(--radius);
  cursor: pointer;
}

.cat-btn.active {
  background: #ecfdf5;
  border-color: #a7f3d0;
  color: var(--primary);
  font-weight: 600;
}
```

**Concepts:**
- Sidebar + content layout
- Active state styling
- Grid for filter options

---

## 15. **Animations & Transitions**

### Smooth Transitions
```css
.btn {
  transition: all 0.2s;
}

.card {
  transition: transform 0.2s;
}

.nav-link {
  transition: color 0.2s;
}
```

**Concepts:**
- `transition` property
- Duration specification
- Multiple property transitions

### Transform Effects
```css
.card:hover {
  transform: translateY(-4px);
}

.btn:active {
  transform: scale(0.98);
}
```

**Concepts:**
- `translateY` - Vertical movement
- `scale` - Size transformation

---

## 16. **Positioning**

### Absolute Positioning
```css
.recipe-header {
  position: relative;
}

.recipe-header .btn {
  position: absolute;
  top: 20px;
  left: 20px;
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
}
```

**Concepts:**
- Relative parent
- Absolute child positioning
- Top, right, bottom, left properties

### Fixed Positioning
```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}
```

**Concepts:**
- Fixed viewport positioning
- Z-index layering

---

## 17. **Overflow & Scrolling**

### Overflow Handling
```css
.recipes-layout {
  overflow-x: auto;
  padding-bottom: 1rem;
}

.card {
  overflow: hidden;
}
```

**Concepts:**
- `overflow-x: auto` - Horizontal scroll
- `overflow: hidden` - Clip content

---

## 18. **Colors & Opacity**

### Color Usage
```css
.text-main {
  color: var(--text-main);
}

.text-muted {
  color: var(--text-muted);
}

.bg-primary {
  background-color: var(--primary);
}
```

**Concepts:**
- CSS variables for colors
- Semantic color naming

### Opacity
```css
.hero-overlay {
  background: rgba(0, 0, 0, 0.5);
}

.btn-ghost:hover {
  background-color: rgba(0,0,0,0.05);
}
```

**Concepts:**
- RGBA for transparency
- Opacity in overlays

---

## 19. **Shadows & Depth**

### Box Shadows
```css
.card {
  box-shadow: var(--shadow);
}

.card:hover {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.btn {
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
```

**Concepts:**
- Shadow variables
- Hover shadow enhancement
- Depth perception

---

## 20. **Border Radius**

### Rounded Corners
```css
.card {
  border-radius: var(--radius);
}

.btn {
  border-radius: var(--radius);
}

.btn-rounded {
  border-radius: 99px;
}

.avatar {
  border-radius: 50%;
}
```

**Concepts:**
- Standard radius
- Pill shape (99px)
- Circular (50%)

---

## 21. **Programming Fundamentals in CSS**

### Variables (Custom Properties)
```css
:root {
  --primary: #198754;
  --spacing-unit: 1rem;
}

.btn {
  background-color: var(--primary);
  padding: var(--spacing-unit);
}
```

**Concepts:**
- Variable declaration
- Variable usage
- Scope management

### Conditionals (Media Queries)
```css
@media (max-width: 768px) {
  .grid-4 {
    grid-template-columns: 1fr;
  }
}
```

**Concept:** Conditional styling based on screen size

---

## 22. **OOP Concepts in CSS**

### Encapsulation
- Component-specific CSS files
- Scoped class names
- BEM naming convention

### Inheritance
```css
body {
  font-family: var(--font-sans);
  color: var(--text-main);
}

/* All elements inherit these properties */
```

**Concept:** Property inheritance from parent elements

### Polymorphism
```css
.btn-primary { /* Primary button */ }
.btn-secondary { /* Secondary button */ }
.btn-outline { /* Outline button */ }
```

**Concept:** Multiple button variants with same base class

---

## 23. **Data Structures in CSS**

### Arrays (Multiple Values)
```css
.gap-1 { gap: 0.25rem; }
.gap-2 { gap: 0.5rem; }
.gap-4 { gap: 1rem; }
.gap-8 { gap: 2rem; }
```

**Concept:** Multiple utility classes for spacing

### Objects (Property Collections)
```css
.card {
  background-color: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
```

**Concept:** Multiple properties grouped in a class

---

## Summary

The CSS in SmartRecipeBook demonstrates:
- **CSS Variables** for theming and consistency
- **Flexbox** for flexible layouts
- **CSS Grid** for complex layouts
- **Responsive Design** with media queries
- **Component-based styling** with utility classes
- **Transitions & Animations** for smooth UX
- **Positioning** for layering and overlays
- **Typography** for hierarchy and readability
- **Color Management** with variables
- **Shadow & Depth** for visual hierarchy
