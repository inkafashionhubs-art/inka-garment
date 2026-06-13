# Design Brief

## Tone & Differentiation
**Industrial Minimalism:** Bold red protagonist paired with deep charcoal steel-grey creates aggressive contrast. Sharp angles, clean typography, white breathing room. Premium quality through intentional simplicity, not decoration.

## Color Palette
| Token | Light OKLCH | Dark OKLCH | Purpose |
|-------|-----------|-----------|---------|
| primary (red) | 0.55 0.22 25 | 0.62 0.24 28 | Energetic accent, CTAs, highlights |
| secondary (charcoal) | 0.18 0.02 280 | 0.28 0.01 280 | Header, footer, navigation |
| muted (grey) | 0.88 0.01 280 | 0.24 0.01 280 | Subtle backgrounds, disabled states |
| border | 0.85 0.01 280 | 0.24 0.01 280 | Card/section dividers |
| background | 0.98 0 0 | 0.12 0.01 280 | Page background |
| foreground | 0.15 0.02 280 | 0.95 0 0 | Body text |

## Typography
| Role | Font | Scale | Weight | Usage |
|------|------|-------|--------|-------|
| Display | Space Grotesk | h1: 2.5rem | 600 | Page titles, hero headlines |
| Body | Plus Jakarta Sans | p: 1rem | 400 | Product descriptions, UI text |
| Mono | JetBrains Mono | code: 0.875rem | 400 | Prices, product codes |

## Structural Zones
| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| Header/Nav | charcoal (secondary) | none | Full-width bar, white text, logo left |
| Main content | white (background) | subtle grey border | Clean breathing space |
| Product cards | light grey (card) | subtle grey border | 4px radius, shadow-card |
| CTA buttons | red (primary) | none | White text, hover: darker red |
| Footer | charcoal (secondary) | top border grey | White text, centered content |

## Component Patterns
- **Buttons:** Red background + white text. Hover: darker red (`0.45 0.2 22`). No secondary variants needed yet.
- **Cards:** Light grey background (`0.92 0.01 280`), subtle shadow. Product image 100% width, price in mono font.
- **Forms (admin):** Dark mode throughout. Red focus ring accent. Clean input styling.
- **FAQ:** Accordion with red chevron indicator. Charcoal headers, white text in dark mode.

## Motion & Transitions
- All interactive elements: `transition-smooth` (0.3s cubic-bezier)
- Button hover: scale-105 + shadow elevation
- Accordion: accordion-down/accordion-up animations (0.2s ease-out)

## Constraints
- No gradients on full-page backgrounds
- Accent red used sparingly: buttons, hover states, focus rings, active indicators
- Charcoal reserved for header/footer/admin navigation
- White space critical—minimum 1rem padding on all cards
- Mobile-first responsive design (sm, md, lg breakpoints)

## Signature Detail
Red accent on product cards on hover: sharp scale + elevated shadow creates tactile feedback. Charcoal header/footer sandwich white content, framing the experience. Geometry-forward typography (Space Grotesk) signals contemporary brand confidence.
