# Tech-Dark Blog Visual Design System Specification

## 🎨 1. Color System

### 1.1 Core Palette

```
Background Hierarchy:
- Base Background: #0a0a0a (rgb(10, 10, 10))
- Surface/Card: #111111 (rgb(17, 17, 17))
- Elevated Surface: #1a1a1a (rgb(26, 26, 26))
- Overlay: #0a0a0a/80% (backdrop-blur contexts)

Border System:
- Default Border: #222222 (rgb(34, 34, 34))
- Subtle Border: #1a1a1a (rgb(26, 26, 26))
- Emphasis Border: #333333 (rgb(51, 51, 51))

Text Hierarchy:
- Primary Text: #e5e5e5 (rgb(229, 229, 229))
- Secondary Text: #888888 (rgb(136, 136, 136))
- Tertiary Text: #666666 (rgb(102, 102, 102))
- Disabled Text: #444444 (rgb(68, 68, 68))

Accent Spectrum (based on #7c7cff):
- Accent 50: #f0f0ff (lightest tint)
- Accent 100: #e0e0ff
- Accent 200: #c0c0ff
- Accent 300: #a0a0ff
- Accent 400: #8e8eff
- Accent 500: #7c7cff (primary accent)
- Accent 600: #6a6aff
- Accent 700: #5858e6
- Accent 800: #4646cc
- Accent 900: #3434b3 (darkest shade)
```

### 1.2 Interactive States

```
Hover States:
- Button Hover: lighten accent by 10% → #8a8aff
- Card Hover: surface + subtle border → #1a1a1a border #333
- Link Hover: accent with underline → #7c7cff + underline-offset
- Interactive Hover: bg #ffffff/5%

Focus States (Accessibility):
- Focus Ring: #7c7cff with 2px offset
- Focus Visible: 2px solid #7c7cff, outline-offset: 2px
- Focus Within: subtle glow effect

Active/Pressed:
- Button Active: darken accent by 10% → #6e6eee
- Scale Down: transform scale(0.98)

Disabled States:
- Opacity: 50%
- Cursor: not-allowed
- Text: #666666
```

### 1.3 Code Block & Syntax Highlighting

```
Code Block Background:
- Inline Code: #1a1a1a with 4px padding
- Code Block: #111111 with 16px padding
- Code Border: #222222

Syntax Highlighting Theme (VS Code Dark+ inspired):
- Keywords (const, let, function, return): #c586c0 (magenta/purple)
- Strings: #ce9178 (orange)
- Numbers: #b5cea8 (light green)
- Comments: #6a9955 (green) + italic
- Functions: #dcdcaa (yellow)
- Variables: #9cdcfe (light blue)
- Types/Interfaces: #4ec9b0 (teal)
- Operators: #d4d4d4 (light gray)
- Constants: #4fc1ff (cyan)
- Import/Export: #c586c0 (magenta)
- JSX Tags: #569cd6 (blue)
- CSS Properties: #9cdcfe (light blue)
- CSS Values: #ce9178 (orange)
- JSON Keys: #9cdcfe (light blue)
- Markdown Headings: #7c7cff (accent)
- Markdown Links: #4ec9b0 (teal)
- Markdown Code: #ce9178 (orange)
- Error/Deleted: #f44747 (red)
- Success/Added: #6a9955 (green)
- Warning: #cca700 (yellow)
- Info: #4fc1ff (cyan)
```

### 1.4 Semantic Colors

```
Status Colors:
- Success: #10b981 (emerald-500) → hover: #059669
- Warning: #f59e0b (amber-500) → hover: #d97706
- Error: #ef4444 (red-500) → hover: #dc2626
- Info: #3b82f6 (blue-500) → hover: #2563eb

Tag/Badge Colors (muted for dark theme):
- Default: bg #1a1a1a, text #888, border #333
- Accent: bg #7c7cff/10%, text #7c7cff, border #7c7cff/30%
- Success: bg #10b981/10%, text #34d399, border #10b981/30%
- Warning: bg #f59e0b/10%, text #fbbf24, border #f59e0b/30%
- Error: bg #ef4444/10%, text #f87171, border #ef4444/30%
```

---

## 📝 2. Typography System

### 2.1 Font Stack

```css
/* Primary Font (Headings & Body) */
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;

/* Code Font */
--font-mono: 'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace;

/* Display Font (Hero sections, optional) */
--font-display: 'Inter', system-ui, sans-serif;
```

### 2.2 Type Scale (Modular Scale 1.250)

```
Heading Hierarchy:
- h1: 2.25rem (36px) / line-height: 1.2 / font-weight: 700 / letter-spacing: -0.025em
- h2: 1.875rem (30px) / line-height: 1.25 / font-weight: 700 / letter-spacing: -0.025em
- h3: 1.5rem (24px) / line-height: 1.3 / font-weight: 600 / letter-spacing: -0.02em
- h4: 1.25rem (20px) / line-height: 1.35 / font-weight: 600 / letter-spacing: -0.015em
- h5: 1.125rem (18px) / line-height: 1.4 / font-weight: 600 / letter-spacing: -0.01em
- h6: 1rem (16px) / line-height: 1.4 / font-weight: 600 / letter-spacing: -0.01em

Body Text:
- Large: 1.125rem (18px) / line-height: 1.7 / font-weight: 400
- Base: 1rem (16px) / line-height: 1.7 / font-weight: 400
- Small: 0.875rem (14px) / line-height: 1.6 / font-weight: 400
- XS: 0.75rem (12px) / line-height: 1.5 / font-weight: 400

Code:
- Code Inline: 0.875rem (14px) / line-height: 1.6 / font-weight: 400
- Code Block: 0.875rem (14px) / line-height: 1.7 / font-weight: 400
- Code Large: 1rem (16px) / line-height: 1.7 / font-weight: 400

Special:
- Caption: 0.75rem (12px) / line-height: 1.5 / font-weight: 500 / letter-spacing: 0.05em / text-transform: uppercase
- Overline: 0.6875rem (11px) / line-height: 1.5 / font-weight: 600 / letter-spacing: 0.1em / text-transform: uppercase
```

### 2.3 Font Weights

```
- Light: 300 (avoid in dark themes, poor readability)
- Regular: 400 (body text)
- Medium: 500 (UI elements, buttons)
- Semi-Bold: 600 (headings, emphasis)
- Bold: 700 (main headings, strong emphasis)
```

---

## 📐 3. Spacing System

### 3.1 Base Scale (4px unit)

```
Space Tokens:
- 0: 0px
- px: 1px (borders)
- 0.5: 0.125rem (2px)
- 1: 0.25rem (4px)
- 1.5: 0.375rem (6px)
- 2: 0.5rem (8px)
- 2.5: 0.625rem (10px)
- 3: 0.75rem (12px)
- 3.5: 0.875rem (14px)
- 4: 1rem (16px)
- 5: 1.25rem (20px)
- 6: 1.5rem (24px)
- 7: 1.75rem (28px)
- 8: 2rem (32px)
- 9: 2.25rem (36px)
- 10: 2.5rem (40px)
- 11: 2.75rem (44px)
- 12: 3rem (48px)
- 14: 3.5rem (56px)
- 16: 4rem (64px)
- 20: 5rem (80px)
- 24: 6rem (96px)
- 28: 7rem (112px)
- 32: 8rem (128px)
```

### 3.2 Component Spacing Guidelines

```
Component Internal Spacing:
- Button Padding: px-4 py-2 (16px 8px) → Small: px-3 py-1.5
- Input Padding: px-3 py-2 (12px 8px)
- Card Padding: p-6 (24px) → Compact: p-4 (16px)
- Badge/Tag Padding: px-2.5 py-0.5 (10px 2px)
- Modal Padding: p-6 (24px) → Footer: px-6 py-4

Component Gap Spacing:
- Button Group: gap-2 (8px)
- Card Stack: gap-4 (16px) or gap-6 (24px)
- List Items: gap-3 (12px)
- Form Fields: gap-4 (16px)
- Section Spacing: gap-8 (32px) or gap-12 (48px)

Layout Spacing:
- Container Padding: px-4 (16px) → Tablet: px-6 (24px) → Desktop: px-8 (32px)
- Section Padding: py-12 (48px) → Large: py-16 (64px) or py-20 (80px)
- Header Height: h-16 (64px)
- Sidebar Width: w-64 (256px)
```

---

## 🔲 4. Border Radius System

### 4.1 Radius Scale

```
Border Radius Tokens:
- none: 0px
- sm: 0.25rem (4px) → Subtle rounding
- DEFAULT: 0.375rem (6px) → Buttons, inputs, tags
- md: 0.5rem (8px) → Cards, code blocks
- lg: 0.75rem (12px) → Modals, large cards
- xl: 1rem (16px) → Feature cards
- 2xl: 1.25rem (20px) → Hero sections
- 3xl: 1.5rem (24px) → Special elements
- full: 9999px → Pills, avatars
```

### 4.2 Component Radius Mapping

```
Components:
- Button: rounded-md (8px)
- Button Pill: rounded-full (9999px)
- Input: rounded-md (8px)
- Textarea: rounded-md (8px)
- Card: rounded-lg (12px)
- Card Image: rounded-t-lg (top 12px)
- Badge/Tag: rounded-full (9999px)
- Avatar: rounded-full (9999px)
- Code Inline: rounded-md (6px)
- Code Block: rounded-lg (12px)
- Modal: rounded-xl (16px)
- Dropdown: rounded-lg (12px)
- Tooltip: rounded-md (8px)
- Skeleton: rounded-md (8px)
- Progress Bar: rounded-full (9999px)
- Tabs: rounded-md (8px)
- Toggle: rounded-full (9999px)
- Checkbox: rounded (4px)
- Radio: rounded-full (9999px)
```

---

## ✨ 5. Shadows & Glow Effects

### 5.1 Shadow System

```
Elevation Shadows:
- shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3)
- shadow-DEFAULT: 0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)
- shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)
- shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -4px rgba(0, 0, 0, 0.4)
- shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4)
- shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.5)
- shadow-inner: inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)
```

### 5.2 Accent Glow Effects

```
Glow System (using accent color #7c7cff):
- glow-sm: 0 0 10px rgba(124, 124, 255, 0.1)
- glow-DEFAULT: 0 0 20px rgba(124, 124, 255, 0.15)
- glow-md: 0 0 30px rgba(124, 124, 255, 0.2)
- glow-lg: 0 0 40px rgba(124, 124, 255, 0.25)
- glow-xl: 0 0 60px rgba(124, 124, 255, 0.3)

Interactive Glow:
- Button Hover Glow: 0 0 20px rgba(124, 124, 255, 0.3)
- Focus Ring Glow: 0 0 0 3px rgba(124, 124, 255, 0.3)
- Card Hover Glow: 0 0 30px rgba(124, 124, 255, 0.1)
- Link Hover Glow: 0 1px 0 #7c7cff (underline glow effect)
```

### 5.3 Gradient Effects

```
Gradient Overlays:
- Subtle Gradient: linear-gradient(180deg, transparent 0%, rgba(10, 10, 10, 0.8) 100%)
- Card Gradient: linear-gradient(135deg, rgba(124, 124, 255, 0.05) 0%, transparent 100%)
- Border Gradient: linear-gradient(135deg, #7c7cff 0%, #5b5bff 100%)
- Text Gradient: linear-gradient(135deg, #7c7cff 0%, #a0a0ff 100%)
- Hero Gradient: radial-gradient(ellipse at center, rgba(124, 124, 255, 0.15) 0%, transparent 70%)
```

---

## 🧩 6. Component Style Specifications

### 6.1 Buttons

```
Base Button:
- Display: inline-flex, items-center, justify-center
- Padding: px-4 py-2 (16px 8px)
- Font: text-sm (14px), font-medium (500)
- Border Radius: rounded-md (8px)
- Transition: all 150ms ease
- Focus: ring-2 ring-accent ring-offset-2 ring-offset-background

Primary Button:
- Background: #7c7cff
- Text: #ffffff
- Hover: #8a8aff + glow effect
- Active: #6e6eee + scale(0.98)
- Disabled: opacity-50, cursor-not-allowed

Secondary Button:
- Background: transparent
- Border: 1px solid #333
- Text: #e5e5e5
- Hover: bg #ffffff/5%, border #444
- Active: bg #ffffff/10%

Ghost Button:
- Background: transparent
- Border: none
- Text: #e5e5e5
- Hover: bg #ffffff/5%
- Active: bg #ffffff/10%

Destructive Button:
- Background: #ef4444
- Text: #ffffff
- Hover: #dc2626 + red glow
- Active: #b91c1c

Icon Button:
- Padding: p-2 (8px)
- Width/Height: w-10 h-10 (40px)
- Border Radius: rounded-md (8px)
```

### 6.2 Tags/Badges

```
Base Tag:
- Display: inline-flex, items-center
- Padding: px-2.5 py-0.5 (10px 2px)
- Font: text-xs (12px), font-medium (500)
- Border Radius: rounded-full (9999px)
- Border: 1px solid transparent

Tag Variants:
- Default: bg #1a1a1a, text #888, border #333
- Accent: bg #7c7cff/10%, text #7c7cff, border #7c7cff/20%
- Success: bg #10b981/10%, text #34d399, border #10b981/20%
- Warning: bg #f59e0b/10%, text #fbbf24, border #f59e0b/20%
- Error: bg #ef4444/10%, text #f87171, border #ef4444/20%

Tag Sizes:
- Small: px-2 py-0.5, text-xs (10px)
- Default: px-2.5 py-0.5, text-xs (12px)
- Large: px-3 py-1, text-sm (14px)
```

### 6.3 Input Fields

```
Base Input:
- Background: #111111
- Border: 1px solid #222222
- Padding: px-3 py-2 (12px 8px)
- Font: text-sm (14px), text #e5e5e5
- Placeholder: text #666666
- Border Radius: rounded-md (8px)
- Transition: all 150ms ease

Input States:
- Hover: border #333333
- Focus: border #7c7cff, ring-2 ring-accent/20, outline none
- Error: border #ef4444, ring-2 ring-error/20
- Disabled: opacity-50, cursor-not-allowed, bg #0a0a0a

Textarea:
- Same as input
- Min Height: min-h-[80px]
- Resize: resize-y

Select:
- Same as input
- Background Image: custom dropdown arrow
- Padding Right: pr-10 (40px)

Search Input:
- Same as input
- Padding Left: pl-10 (40px) for icon
- Icon Color: #666666
```

### 6.4 Navigation Bar

```
Navbar Container:
- Position: fixed, top-0, left-0, right-0
- Height: h-16 (64px)
- Background: rgba(10, 10, 10, 0.8)
- Backdrop Filter: blur(12px)
- Border Bottom: 1px solid #222222
- Z Index: z-50

Navbar Content:
- Max Width: max-w-6xl (1152px)
- Padding: px-4 (16px) → Tablet: px-6 (24px) → Desktop: px-8 (32px)
- Alignment: items-center, justify-between

Nav Links:
- Font: text-sm (14px), font-medium (500)
- Color: #888888
- Hover: #e5e5e5
- Active: #7c7cff
- Padding: px-3 py-2 (12px 8px)
- Border Radius: rounded-md (8px)
- Hover Background: #ffffff/5%

Mobile Menu:
- Background: #0a0a0a
- Border Top: 1px solid #222222
- Padding: p-4 (16px)
- Gap: gap-2 (8px)
```

### 6.5 Cards

```
Base Card:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Padding: p-6 (24px)
- Transition: all 200ms ease

Card Hover:
- Border Color: #333333
- Transform: translateY(-2px)
- Shadow: shadow-lg
- Glow: subtle accent glow (optional)

Card Variants:
- Default: as above
- Elevated: bg #1a1a1a, border #333
- Outlined: bg transparent, border #333
- Interactive: cursor-pointer, hover effects

Card Image:
- Border Radius: rounded-t-lg (top 12px)
- Margin: -m-6 mb-6 (negative margin to extend to edges)
- Object Fit: object-cover

Card Footer:
- Border Top: 1px solid #222222
- Margin Top: mt-6 (24px)
- Padding Top: pt-4 (16px)
```

### 6.6 Code Blocks

```
Inline Code:
- Background: #1a1a1a
- Padding: px-1.5 py-0.5 (6px 2px)
- Font: font-mono, text-sm (14px)
- Color: #e5e5e5
- Border Radius: rounded-md (6px)
- Border: 1px solid #222222

Code Block:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Padding: p-4 (16px)
- Font: font-mono, text-sm (14px)
- Line Height: leading-relaxed (1.75)
- Overflow: overflow-x-auto

Code Block Header:
- Background: #1a1a1a
- Border Bottom: 1px solid #222222
- Padding: px-4 py-2 (16px 8px)
- Font: text-xs (12px), text #888
- Border Radius: rounded-t-lg (top 12px)

Line Numbers:
- Color: #444444
- Padding Right: pr-4 (16px)
- Border Right: 1px solid #222222
- Margin Right: mr-4 (16px)
- User Select: select-none

Copy Button:
- Position: absolute, top-3, right-3
- Background: #1a1a1a
- Border: 1px solid #333
- Padding: p-1.5 (6px)
- Border Radius: rounded-md (6px)
- Hover: bg #222
- Icon Size: w-4 h-4 (16px)
```

### 6.7 Modal/Dialog

```
Overlay:
- Background: rgba(0, 0, 0, 0.7)
- Backdrop Filter: blur(4px)

Modal Container:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-xl (16px)
- Shadow: shadow-2xl
- Max Width: max-w-lg (512px) → Large: max-w-2xl (672px)
- Margin: mx-4 (16px)

Modal Header:
- Padding: p-6 pb-4 (24px 16px)
- Border Bottom: 1px solid #222222

Modal Body:
- Padding: p-6 (24px)

Modal Footer:
- Padding: p-6 pt-4 (24px 16px)
- Border Top: 1px solid #222222
- Gap: gap-3 (12px)
- Justify: justify-end
```

### 6.8 Dropdown/Popover

```
Dropdown Container:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Shadow: shadow-xl
- Padding: p-1 (4px)
- Min Width: min-w-[200px]

Dropdown Item:
- Padding: px-3 py-2 (12px 8px)
- Font: text-sm (14px)
- Color: #e5e5e5
- Border Radius: rounded-md (8px)
- Hover: bg #ffffff/5%
- Active: bg #ffffff/10%
- Disabled: opacity-50, cursor-not-allowed

Dropdown Separator:
- Height: h-px (1px)
- Background: #222222
- Margin: my-1 (4px)
```

### 6.9 Tooltip

```
Tooltip:
- Background: #1a1a1a
- Border: 1px solid #333333
- Padding: px-2.5 py-1.5 (10px 6px)
- Font: text-xs (12px)
- Color: #e5e5e5
- Border Radius: rounded-md (8px)
- Shadow: shadow-lg
- Max Width: max-w-xs (320px)

Tooltip Arrow:
- Size: 6px
- Background: matches tooltip bg
- Border: matches tooltip border
```

### 6.10 Toast/Notification

```
Toast Container:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Padding: p-4 (16px)
- Shadow: shadow-xl
- Max Width: max-w-sm (384px)

Toast Variants:
- Default: border #333
- Success: border-left 4px #10b981
- Warning: border-left 4px #f59e0b
- Error: border-left 4px #ef4444
- Info: border-left 4px #3b82f6

Toast Icon:
- Size: w-5 h-5 (20px)
- Margin Right: mr-3 (12px)
```

---

## 📱 7. Responsive Breakpoints

```
Breakpoints:
- sm: 640px (Small tablets, large phones)
- md: 768px (Tablets)
- lg: 1024px (Small laptops)
- xl: 1280px (Desktops)
- 2xl: 1536px (Large screens)

Container Max Widths:
- Default: 100%
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

Blog Content Width:
- Max Width: max-w-3xl (768px) for readability
- Wide Content: max-w-5xl (1024px) for code blocks
- Full Width: max-w-7xl (1280px) for layouts
```

---

## ♿ 8. Accessibility Standards

```
Color Contrast Requirements:
- Normal Text: 4.5:1 minimum (WCAG AA)
- Large Text (18px+): 3:1 minimum
- UI Components: 3:1 minimum

Focus Indicators:
- All interactive elements must have visible focus states
- Focus ring: 2px solid #7c7cff, offset 2px
- Never use outline: none without alternative

Keyboard Navigation:
- All interactive elements focusable
- Logical tab order
- Skip navigation link
- Focus trapping in modals

Screen Reader Support:
- Proper heading hierarchy (h1 → h6)
- Alt text for images
- ARIA labels for icons
- Form labels associated with inputs
- Status messages with role="status"
```

---

## 🎭 9. Animation & Transitions

```
Transition Durations:
- Fast: 150ms (hover states, focus)
- Normal: 200ms (most transitions)
- Slow: 300ms (modals, dropdowns)
- Slower: 500ms (page transitions)

Easing Functions:
- Ease: cubic-bezier(0.4, 0, 0.2, 1) - Default
- Ease In: cubic-bezier(0.4, 0, 1, 1) - Entering
- Ease Out: cubic-bezier(0, 0, 0.2, 1) - Exiting
- Ease In Out: cubic-bezier(0.4, 0, 0.2, 1) - Moving

Common Transitions:
- Hover: transition-all duration-150
- Focus: transition-all duration-100
- Color: transition-colors duration-200
- Transform: transition-transform duration-200
- Opacity: transition-opacity duration-200

Micro-interactions:
- Button Press: scale(0.98) on active
- Card Hover: translateY(-2px) on hover
- Link Underline: width 0 → 100% on hover
- Icon Rotation: rotate(180deg) for expand/collapse
- Skeleton Pulse: opacity 50% → 100% animation
```

---

## 📋 10. Tailwind CSS Configuration Reference

```javascript
// tailwind.config.js structure
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#111111',
        'surface-elevated': '#1a1a1a',
        border: {
          DEFAULT: '#222222',
          subtle: '#1a1a1a',
          emphasis: '#333333',
        },
        text: {
          primary: '#e5e5e5',
          secondary: '#888888',
          tertiary: '#666666',
          disabled: '#444444',
        },
        accent: {
          50: '#f0f0ff',
          100: '#e0e0ff',
          200: '#c0c0ff',
          300: '#a0a0ff',
          400: '#8e8eff',
          500: '#7c7cff',
          600: '#6a6aff',
          700: '#5858e6',
          800: '#4646cc',
          900: '#3434b3',
          DEFAULT: '#7c7cff',
        },
        success: {
          DEFAULT: '#10b981',
          light: '#34d399',
        },
        warning: {
          DEFAULT: '#f59e0b',
          light: '#fbbf24',
        },
        error: {
          DEFAULT: '#ef4444',
          light: '#f87171',
        },
        info: {
          DEFAULT: '#3b82f6',
          light: '#60a5fa',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'SF Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        'h1': ['2.25rem', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.025em' }],
        'h2': ['1.875rem', { lineHeight: '1.25', fontWeight: '700', letterSpacing: '-0.025em' }],
        'h3': ['1.5rem', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '-0.02em' }],
        'h4': ['1.25rem', { lineHeight: '1.35', fontWeight: '600', letterSpacing: '-0.015em' }],
        'h5': ['1.125rem', { lineHeight: '1.4', fontWeight: '600', letterSpacing: '-0.01em' }],
        'h6': ['1rem', { lineHeight: '1.4', fontWeight: '600', letterSpacing: '-0.01em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['0.75rem', { lineHeight: '1.5', fontWeight: '500', letterSpacing: '0.05em' }],
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(124, 124, 255, 0.1)',
        'glow': '0 0 20px rgba(124, 124, 255, 0.15)',
        'glow-md': '0 0 30px rgba(124, 124, 255, 0.2)',
        'glow-lg': '0 0 40px rgba(124, 124, 255, 0.25)',
        'glow-xl': '0 0 60px rgba(124, 124, 255, 0.3)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'skeleton': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

---

## 📐 11. Layout Grid System

```
Grid Configuration:
- Columns: 12
- Gutter: 24px (gap-6)
- Margin: 16px (px-4) → Tablet: 24px (px-6) → Desktop: 32px (px-8)

Content Widths:
- Narrow (prose): max-w-3xl (768px)
- Medium: max-w-4xl (896px)
- Wide: max-w-5xl (1024px)
- Full: max-w-7xl (1280px)

Blog Layout:
- Sidebar: hidden on mobile, w-64 (256px) on desktop
- Main Content: flex-1
- Table of Contents: w-48 (192px) on large screens
```

---

## ✍️ 12. Blog-Specific Components

### 12.1 Article Card

```
Article Card:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Padding: p-6 (24px)
- Hover: translateY(-2px), border #333, shadow-lg

Card Image:
- Height: h-48 (192px)
- Border Radius: rounded-t-lg (top 12px)
- Object Fit: object-cover
- Overlay: gradient from transparent to #0a0a0a/50%

Card Content:
- Title: text-lg (18px), font-semibold, text #e5e5e5
- Excerpt: text-sm (14px), text #888, line-clamp-2
- Meta: text-xs (12px), text #666
- Tags: gap-2 (8px), mt-4 (16px)

Card Footer:
- Border Top: 1px solid #222222
- Margin Top: mt-4 (16px)
- Padding Top: pt-4 (16px)
- Author: text-sm (14px), text #888
- Date: text-xs (12px), text #666
```

### 12.2 Table of Contents

```
TOC Container:
- Position: sticky, top-24 (96px)
- Max Height: max-h-[calc(100vh-120px)]
- Overflow: overflow-y-auto
- Padding: p-4 (16px)
- Border Left: 2px solid #222222

TOC Item:
- Padding: py-1.5 (6px)
- Font: text-sm (14px)
- Color: #888888
- Hover: #e5e5e5
- Active: #7c7cff
- Indentation: ml-4 (16px) for h3, ml-8 (32px) for h4

Active Indicator:
- Border Left: 2px solid #7c7cff
- Position: absolute, left-0
- Height: full height of item
```

### 12.3 Code Block with Syntax Highlighting

```
Code Container:
- Position: relative
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Margin: my-6 (24px)

Header:
- Display: flex, items-center, justify-between
- Background: #1a1a1a
- Border Bottom: 1px solid #222222
- Padding: px-4 py-2 (16px 8px)
- Border Radius: rounded-t-lg (top 12px)
- Language Label: text-xs (12px), text #888, font-mono
- Copy Button: absolute, top-2, right-2

Code Content:
- Padding: p-4 (16px)
- Font: font-mono, text-sm (14px)
- Line Height: leading-relaxed (1.75)
- Overflow: overflow-x-auto
- Tab Size: 2

Line Numbers:
- Display: inline-block
- Width: w-8 (32px)
- Color: #444444
- Text Align: text-right
- Padding Right: pr-4 (16px)
- Border Right: 1px solid #222222
- Margin Right: mr-4 (16px)
- User Select: select-none

Highlight Line:
- Background: #ffffff/5%
- Margin: 0 -16px (negative margin to extend)
- Padding: 0 16px
- Border Left: 3px solid #7c7cff
```

---

## 🎨 13. Icon System

```
Icon Sizes:
- xs: w-3 h-3 (12px)
- sm: w-4 h-4 (16px)
- md: w-5 h-5 (20px)
- lg: w-6 h-6 (24px)
- xl: w-8 h-8 (32px)

Icon Colors:
- Default: currentColor (inherits from text)
- Muted: #666666
- Subtle: #444444
- Accent: #7c7cff
- Success: #10b981
- Warning: #f59e0b
- Error: #ef4444

Icon Stroke:
- Width: 1.5px or 2px
- Line Cap: round
- Line Join: round

Recommended Icon Library:
- Lucide Icons (consistent, open source)
- Heroicons (Tailwind official)
- Phosphor Icons (comprehensive)
```

---

## 📊 14. Data Display

### 14.1 Tables

```
Table Container:
- Background: #111111
- Border: 1px solid #222222
- Border Radius: rounded-lg (12px)
- Overflow: overflow-hidden

Table Header:
- Background: #1a1a1a
- Border Bottom: 1px solid #222222
- Padding: px-4 py-3 (16px 12px)
- Font: text-sm (14px), font-semibold (600), text #888
- Text Transform: uppercase
- Letter Spacing: tracking-wider

Table Row:
- Border Bottom: 1px solid #1a1a1a
- Hover: bg #ffffff/5%
- Padding: px-4 py-3 (16px 12px)

Table Cell:
- Font: text-sm (14px)
- Color: #e5e5e5
```

### 14.2 Lists

```
Unordered List:
- List Style: disc
- Padding Left: pl-5 (20px)
- Color: #888888
- Marker Color: #444444

Ordered List:
- List Style: decimal
- Padding Left: pl-5 (20px)
- Color: #888888
- Marker Color: #444444

Description List:
- Term (dt): font-semibold (600), text #e5e5e5
- Description (dd): text #888, ml-4 (16px)
- Margin Bottom: mb-4 (16px) between pairs
```

### 14.3 Progress Indicators

```
Progress Bar:
- Height: h-2 (8px)
- Background: #1a1a1a
- Border Radius: rounded-full (9999px)
- Fill: #7c7cff
- Fill Border Radius: rounded-full

Spinner:
- Size: w-5 h-5 (20px) → Large: w-8 h-8 (32px)
- Border: 2px solid #222222
- Border Top: 2px solid #7c7cff
- Animation: spin 1s linear infinite

Skeleton:
- Background: #1a1a1a
- Border Radius: rounded-md (8px)
- Animation: pulse 1.5s ease-in-out infinite
- Shimmer: gradient from #1a1a1a to #222222
```

---

## 🖼️ 15. Image & Media

```
Image Styles:
- Border Radius: rounded-lg (12px)
- Object Fit: object-cover
- Aspect Ratios: 16/9, 4/3, 1/1

Image Caption:
- Font: text-sm (14px)
- Color: #888888
- Text Align: center
- Margin Top: mt-2 (8px)
- Font Style: italic

Image Placeholder:
- Background: #1a1a1a
- Border: 2px dashed #333333
- Border Radius: rounded-lg (12px)
- Min Height: min-h-[200px]
```

---

## 📝 16. Markdown Content Styling

```
Prose Container:
- Max Width: max-w-3xl (768px)
- Margin: mx-auto
- Padding: px-4 (16px)

Paragraph:
- Margin Bottom: mb-6 (24px)
- Line Height: leading-relaxed (1.75)
- Color: #e5e5e5

Links:
- Color: #7c7cff
- Text Decoration: underline
- Text Underline Offset: underline-offset-4
- Hover: #8a8aff

Bold: font-semibold (600), text #e5e5e5
Italic: italic, text #888

Blockquote:
- Border Left: 4px solid #7c7cff
- Padding Left: pl-4 (16px)
- Color: #888888
- Font Style: italic
- Margin: my-6 (24px)

Horizontal Rule:
- Border: none
- Border Top: 1px solid #222222
- Margin: my-8 (32px)

Images in Content:
- Full Width: w-full
- Border Radius: rounded-lg (12px)
- Margin: my-8 (32px)
```

---

## 🔧 17. Utility Classes Reference

```
Glass Effect:
- bg-[rgba(17,17,17,0.8)]
- backdrop-blur-xl
- border border-[#222222]

Glow Effect:
- shadow-[0_0_20px_rgba(124,124,255,0.15)]

Gradient Text:
- bg-gradient-to-r from-[#7c7cff] to-[#a0a0ff]
- bg-clip-text text-transparent

Truncate:
- overflow-hidden
- text-ellipsis
- whitespace-nowrap

Line Clamp:
- display: -webkit-box
- -webkit-line-clamp: 2
- -webkit-box-orient: vertical
- overflow: hidden

Selection:
- selection:bg-[#7c7cff/30%]
- selection:text-white

Scrollbar:
- scrollbar-thin
- scrollbar-track-[#111111]
- scrollbar-thumb-[#333333]
- scrollbar-thumb-rounded-full
```

---

## 📚 18. Design System Usage Guidelines

### Color Usage Rules:
1. **Background Hierarchy**: Use #0a0a0a for base, #111111 for cards/surfaces, #1a1a1a for elevated elements
2. **Text Hierarchy**: Primary #e5e5e5 for main content, Secondary #888 for supporting text, Tertiary #666 for hints
3. **Accent Usage**: Use sparingly for CTAs, links, active states. Avoid large accent backgrounds
4. **Borders**: Default #222 for subtle separation, #333 for emphasis or hover states

### Typography Rules:
1. **Heading Hierarchy**: Maintain clear h1-h6 structure, never skip levels
2. **Line Length**: Keep body text between 60-75 characters for readability
3. **Font Weights**: Use 400 for body, 500 for UI, 600-700 for headings
4. **Code Font**: Always use monospace for code, never proportional fonts

### Spacing Rules:
1. **Consistent Rhythm**: Stick to the 4px grid, avoid arbitrary values
2. **Component Spacing**: Use consistent internal padding for similar components
3. **Section Spacing**: Use larger gaps (48px, 64px) between major sections
4. **Related Elements**: Use smaller gaps (8px, 12px) between related items

### Interactive States:
1. **Hover**: Subtle background change or border color shift
2. **Focus**: Always visible, using accent color ring
3. **Active**: Slight scale down or color darken
4. **Disabled**: Reduced opacity, no pointer events

### Accessibility:
1. **Color Contrast**: Always check contrast ratios, especially with gray text
2. **Focus States**: Never remove focus indicators
3. **Alt Text**: Provide meaningful descriptions for images
4. **Semantic HTML**: Use proper heading hierarchy and landmarks

---

## 🎯 19. Design Principles

### Visual Hierarchy:
- Use size, weight, and color to establish clear hierarchy
- Most important elements should be largest and highest contrast
- Use accent color sparingly to draw attention

### Consistency:
- Stick to the defined spacing scale
- Use consistent border radius across similar components
- Maintain consistent interaction patterns

### Readability:
- Optimal line length (60-75 characters)
- Sufficient line height (1.6-1.75 for body text)
- Clear contrast between text and background

### Performance:
- Minimize shadows and blur effects on mobile
- Use CSS transitions instead of JavaScript animations
- Optimize images and use lazy loading

### Dark Theme Best Practices:
- Avoid pure white (#fff) for text, use #e5e5e5 or lower
- Use subtle borders instead of shadows for depth
- Mute colors slightly to reduce eye strain
- Test with different screen brightness levels

---

## 📱 20. Responsive Design Guidelines

### Mobile (< 640px):
- Single column layout
- Larger touch targets (44px minimum)
- Reduced padding and margins
- Hide non-essential elements
- Stack navigation vertically

### Tablet (640px - 1023px):
- Two column layout where appropriate
- Medium spacing
- Show sidebar if needed
- Optimize for both touch and mouse

### Desktop (1024px+):
- Multi-column layouts
- Full navigation
- Larger content width
- Hover states fully supported
- Sidebars and auxiliary content visible

### Large Desktop (1280px+):
- Maximum content width (1280px)
- Generous spacing
- Additional columns or sidebars
- Optimize for wide screens

---

**Design System Version**: 1.0
**Last Updated**: 2026-05-26
**Maintainer**: UI Designer

---

This specification provides a complete foundation for your tech-dark blog implementation. All values are ready to be translated into Tailwind CSS configuration and component styles.
