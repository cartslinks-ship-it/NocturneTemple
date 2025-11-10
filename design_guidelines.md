# Nocturne Temple Design Guidelines

## Design Approach: Custom Occult Aesthetic

This platform requires a unique mystical, ceremonial design that evokes secret societies and esoteric knowledge. Draw inspiration from occult aesthetics, art deco mysticism, and exclusive member clubs while maintaining modern usability.

## Core Design Principles

1. **Mystery & Exclusivity**: Create a sense of entering sacred, hidden spaces
2. **Ceremonial Elegance**: Refined, deliberate interactions that feel intentional
3. **Atmospheric Depth**: Layered shadows and subtle glows create dimension
4. **Content Sanctity**: Exclusive content should feel precious and protected

## Typography System

**Primary Font**: Cinzel or Cormorant Garamond (ceremonial serif) via Google Fonts
- Hero/Display: 48-72px, weight 600-700
- Section Headings: 32-40px, weight 500-600
- Body: 16-18px, weight 400
- Captions/Meta: 14px, weight 300

**Secondary Font**: Inter or Outfit (modern sans-serif)
- UI Elements, buttons, labels: 14-16px
- Navigation: 15px, weight 500

## Layout System

**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Container Widths**:
- Full-width sections with inner max-w-7xl
- Content sections: max-w-6xl
- Text content: max-w-4xl

**Grid Patterns**:
- Creator cards: 3-column grid on desktop (lg:grid-cols-3), 2 on tablet (md:grid-cols-2), 1 on mobile
- Post feed: Masonry-style or 2-column grid with varying heights
- Dashboard: Sidebar navigation (256px) + main content area

## Component Library

### Navigation
- Sticky header with semi-transparent backdrop blur (backdrop-blur-md)
- Logo/symbol on left, navigation center, wallet/profile right
- Mobile: Hamburger menu with slide-in drawer
- Subtle glow effect on active navigation items

### Buttons
- Primary: Maroon (#7A0026) with subtle inner glow, rounded-lg
- Secondary: Outlined with crimson accent (#B3123F)
- Ghost: Transparent with hover background
- All buttons: px-6 py-3, smooth transitions

### Cards
- Creator cards: Vertical layout with symbol/avatar, ritual name, member count, join button
- Post cards: Image/video thumbnail, title, lock icon if members-only, unlock price badge
- Elevated appearance with subtle border in maroon/crimson
- Hover: Lift effect (translate-y-1) with increased glow

### Forms
- Input fields: Dark backgrounds with rose-tinted borders
- Focus states: Crimson glow effect
- Labels above inputs, helper text below
- Validation states with appropriate color shifts

### Media Players
- Video: Custom controls with maroon accents
- HLS player wrapped in bordered container
- Lock overlay for restricted content with blur effect
- Live indicator: Pulsing crimson dot

### Modal/Overlays
- Center-aligned with backdrop blur
- Ceremonial framing with subtle borders
- Close button top-right with X icon
- Payment modals: Emphasize security with lock icons

## Page-Specific Layouts

### Landing Page
**Hero Section**: Full-viewport (100vh) with atmospheric background image (mystical temple/candles/occult symbols in darkness)
- Centered headline with ceremonial typography
- Subheading explaining the platform concept
- Primary CTA: "Enter the Temple" button with glow effect
- Secondary CTA: "Discover Creators"
- Floating card showing member testimonial or featured creator

**Features Section**: 3-column grid
- Icons: Use Heroicons with custom styling (larger, maroon-tinted)
- Each feature: Icon, title, description
- "Exclusive Content", "Sacred Circles", "Mystical Payments"

**Creator Showcase**: Horizontal scrolling carousel or 4-column grid
- Featured creator cards with ritual names and symbols
- "Join Circle" CTAs

**How It Works**: Step-by-step with numbered ceremonial icons
- Vertical timeline on mobile, horizontal on desktop

**CTA Section**: Dark panel with centered text and prominent join button

### Creator Dashboard
- Left sidebar: Navigation (Posts, Members, Analytics, Settings)
- Main area: Stats cards (members, revenue, views) in 3-column grid
- Recent posts table with status indicators
- Upload button prominently placed top-right

### Temple Feed (Member View)
- Two-column masonry grid on desktop
- Post cards with creator symbol, preview, lock states
- Filter sidebar: By creator, content type
- Infinite scroll loading

### Profile Pages
- Cover image area (ritual symbol or atmospheric background)
- Creator info: Large ritual name, bio, member count, join button
- Tabs: Posts, About, Community
- Posts grid below with lock indicators

### Post Detail Page
- Large media area (image/video player)
- Content below: Title, creator info, description
- Sidebar: Unlock/membership CTA if restricted
- Comments section (subtle, non-distracting)

## Visual Treatments

**Depth & Shadows**: Multiple shadow layers for elevation
- Cards: shadow-lg with maroon tint
- Modals: shadow-2xl

**Glows**: Subtle inner/outer glows on interactive elements
- Buttons, cards on hover: box-shadow with crimson/maroon

**Borders**: Thin (1px) borders in maroon/crimson for definition

**Icons**: Heroicons throughout, sized 20-24px for UI, 32-40px for features

**Animations**: Minimal, purposeful
- Fade-ins for content loading
- Smooth hover transitions (200ms)
- Glow pulse on live indicators

## Images Strategy

**Hero**: Large atmospheric background image (mystical temple interior, candles, sacred geometry)
**Creator Symbols**: Circular avatars, 120px on profiles, 48px in cards
**Post Thumbnails**: 16:9 aspect ratio, responsive
**Background Textures**: Subtle noise/grain overlays for depth

## Dark/Light Mode Implementation

**Dark Mode** (Default):
- Backgrounds: #0B0A0A with subtle texture
- Text: #F8F8F8
- Accents as specified in color palette

**Light Mode**:
- Backgrounds: #F8F8F8 with warm tint
- Text: #0B0A0A
- Maroon elements remain prominent
- Reduce glow intensity, increase border definition

Toggle in header: Moon/sun icon, smooth transition

## Accessibility
- Maintain WCAG AA contrast ratios (adjust rose/maroon on light backgrounds)
- All interactive elements keyboard accessible
- Focus indicators with crimson outline
- Alt text for all images/symbols
- ARIA labels for icon-only buttons