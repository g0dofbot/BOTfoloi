# Design System for Abhinav Vashishtha's Portfolio

## 1. Color Palette
The portfolio uses a deep, noise-textured dark mode base with a soft, ethereal glow.

- **Background (Base)**: `#08080A` (Deep dark)
- **Primary Text**: `#E2E8F0` (Soft light gray for high legibility without harsh contrast)
- **Secondary Text**: `#94A3B8` (Muted gray for supplementary details)
- **Accent (Glow & Active States)**: `#8B5CF6` (Muted neon purple)
- **Secondary Accent**: `#38BDF8` (Subtle cyan for specific interactions)
- **Glass Panel Background**: `rgba(255, 255, 255, 0.03)` with `rgba(255, 255, 255, 0.05)` border.

## 2. Typography
- **Primary Font (Body & Headings)**: `Inter`, sans-serif. Highly legible, clean, and modern.
- **Secondary Font (Code, Metrics, Tags)**: `Space Mono` or `JetBrains Mono`, monospace. Gives a technical, developer-centric feel.

## 3. Design Variables & Utilities

### Spacing & Padding
- `--space-xs`: `0.5rem`
- `--space-sm`: `1rem`
- `--space-md`: `2rem`
- `--space-lg`: `4rem`
- `--space-xl`: `8rem`

### Border Radius
Focus on smooth, pill-shaped, or heavily rounded cards.
- `--radius-sm`: `8px`
- `--radius-md`: `16px`
- `--radius-lg`: `24px`
- `--radius-pill`: `9999px`

### Glassmorphism
- **Backdrop Blur**: `blur(12px)`
- **Border**: `1px solid rgba(255, 255, 255, 0.08)`
- **Shadow**: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`

### Noise Texture
A subtle SVG-based noise overlay applied to the main background to give it a tactile, premium feel.

## 4. Responsive Breakpoints
- **Mobile**: `< 768px` (Standard vertical flow, stacked cards)
- **Tablet**: `768px - 1024px` (Adjusted padding and font sizes)
- **Desktop**: `> 1024px` (Full Z-axis and GSAP animation layout)

## 5. Animation Guidelines
- **Target**: 60fps buttery smooth.
- **Easting**: Use custom cubic-bezier (e.g., `cubic-bezier(0.16, 1, 0.3, 1)`) or GSAP's `power3.out`.
- **Accessibility**: Wrap all animations in `@media (prefers-reduced-motion: no-preference)` or GSAP `matchMedia` to provide fallbacks (simple fades instead of translations) for users with reduced motion preferences.
- **Z-Axis Scroll**: Parallax overlapping layers with scaled depth.
