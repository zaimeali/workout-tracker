# Antigravity IDE Skill: workout-ui-system

## Metadata
- **Name:** workout-ui-system
- **Version:** 1.0
- **Framework:** Angular (Signals, SSR, Hydration)
- **Description:** Athletic dark-themed design system for workout planner app. Enforces consistent UI, spacing, typography, and component patterns.

---

## 🎨 DESIGN TOKENS (SOURCE OF TRUTH)

### Colors
| Category | Token | Value |
| :--- | :--- | :--- |
| **Primary** | Electric | `#00FFD1` |
| | Dark | `#00CCB3` |
| **Secondary**| Coral | `#FF6B6B` |
| | Purple | `#A855F7` |
| | Yellow | `#FFD93D` |
| **Background**| Main | `#0A0E1A` |
| | Surface | `#141827` |
| | Elevated | `#1E2536` |
| **Text** | Primary | `#FFFFFF` |
| | Secondary | `#A0AEC0` |
| | Muted | `#64748B` |
| **Semantic** | Success | `#10B981` |
| | Warning | `#F59E0B` |
| | Error | `#EF4444` |
| | Info | `#3B82F6` |

### Typography
- **Font Family (Display):** `'Bebas Neue', sans-serif`
- **Font Family (Body):** `'DM Sans', sans-serif`

| Token | Size | Weight | Usage |
| :--- | :--- | :--- | :--- |
| **Display 1** | 64px | 700 | Hero headers |
| **Display 2** | 48px | 700 | Section headers |
| **Heading 1** | 32px | 700 | Feature titles |
| **Heading 2** | 24px | 700 | Card titles |
| **Body Large** | 18px | 400 | Intro text |
| **Body Regular**| 16px | 400 | Standard text |
| **Body Small** | 14px | 400 | Metadata / Captions |

### Spacing & Layout
- **Scale (px):** `xs: 4`, `sm: 8`, `md: 16`, `lg: 24`, `xl: 32`, `xxl: 48`, `xxxl: 64`
- **Radius:** `sm: 6`, `md: 12`, `lg: 16`, `xl: 24`, `full: 9999`
- **Shadows:** - `sm`: `0 2px 8px rgba(0,0,0,0.3)`
    - `md`: `0 4px 16px rgba(0,0,0,0.4)`
    - `lg`: `0 8px 32px rgba(0,0,0,0.5)`
    - `glow`: `0 0 20px rgba(0,255,209,0.3)`

### Motion
- **Transitions:** `fast: 150ms ease`, `base: 250ms ease`, `slow: 400ms ease`

---

## 🧩 COMPONENT SYSTEM

### Button
- **Primary:** Gradient (`electric` → `dark`), text `background.main`, `glow` shadow.
- **Secondary:** `background.elevated`, `2px solid electric` border.
- **Ghost:** Transparent, `1px solid text.muted` border.
- **Rules:** Must use design tokens; Min-height 44px for touch targets.

### Card
- **Base:** `background.elevated`, `radius.lg`, `spacing.lg` padding.
- **Interaction:** Hover triggers `translateY(-4)`, `primary.electric` border, and `shadow.lg`.

### Input
- **Base:** `background.main`, `2px solid background.elevated`, `radius.md`.
- **Focus:** `primary.electric` border with `glow` outline.

### Stat Card
- **Layout:** Vertical.
- **Accent:** Gradient bar (`electric` → `purple`).
- **Value:** `font.display`, 48px, gradient text (`electric` → `coral`).

---

## 🧠 LAYOUT & RESPONSIVE

### Grid & Container
- **Grid:** 12 columns, responsive.
- **Container:** Max-width 1400px, centered, `spacing.xxl` padding.

### Shell Components
- **Header:** 72px height, fixed position. Layout: [Logo | Navigation | User Menu].
- **Sidebar:** 280px width, collapsible.

### Responsive Breakpoints
- **Mobile:** 320px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px - 1439px
- **Large:** 1440px+

### Mobile Behavior
- Replace top navigation with bottom navigation bar.
- Force single-column layout for workout logs.
- Stats grid forced to 2 columns.
- Ensure all touch targets are `>= 44px`.

---

## 🧱 IMPLEMENTATION RULES (ANGULAR)

### Styling Architecture
- **Tooling:** SCSS + Angular Material.
- **Rules:**
    - Always use CSS variables linked to tokens.
    - Never hardcode HEX colors in component styles.
    - Use Angular Material for complex accessible components (Calendar, Modals).

### Component Logic
- Components must be **Standalone**.
- Components must be **Presentational** (Dumb); emit events for logic.
- **Naming Pattern:** BEM-inspired (`.component__element--modifier`).

---

## ♿ ACCESSIBILITY & ANTI-PATTERNS

### Accessibility (A11Y)
- **Contrast:** Body text >= 4.5:1; Large text >= 3:1.
- **Focus States:** `3px primary.electric` with 30% opacity.
- **Rules:** Keyboard navigation support, ARIA labels, and respect `prefers-reduced-motion`.

### 🚫 Anti-Patterns (Avoid)
- Hardcoded HEX colors or pixel values.
- Inline styles.
- Mixing business logic with UI rendering.
- Inconsistent spacing (use the defined scale).
- Non-responsive fixed-width layouts.