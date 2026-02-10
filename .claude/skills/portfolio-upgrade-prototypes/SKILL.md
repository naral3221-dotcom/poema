---
name: portfolio-upgrade-prototypes
description: Upgrades all POEMA portfolio prototypes to production-ready, visually stunning interactive demos with advanced animations, glassmorphism, 3D effects, and creative frontend techniques.
argument-hint: "[slug|all] e.g., 'all', 'fintech-dashboard', 'fashion-store'"
disable-model-invocation: true
allowed-tools: Task, Read, Grep, Glob, Write, Edit, Bash
---

# Portfolio Prototype Upgrade Pipeline

Upgrade portfolio prototypes to "wow" level with advanced frontend techniques.

## Target

- `$ARGUMENTS` specifies which prototypes to upgrade:
  - `all` (default) - Upgrade all 8 prototypes
  - Specific slug - Upgrade only that prototype

## Prototype Registry

| Slug | Directory | Component | Category |
|------|-----------|-----------|----------|
| tech-startup-branding | fintech-dashboard | FintechDashboard | web |
| fashion-ecommerce | fashion-store | FashionStore | ecommerce |
| cosmetic-marketing | cosmetic-campaign | CosmeticCampaign | marketing |
| edutech-platform | edutech-platform | EdutechPlatform | web |
| healthcare-app | healthcare-app | HealthcareApp | web |
| restaurant-franchise | restaurant-franchise | RestaurantFranchise | ecommerce |
| saas-b2b-dashboard | saas-dashboard | SaasDashboard | web |
| real-estate-platform | real-estate | RealEstatePlatform | marketing |

## Upgrade Strategy Per Prototype

### 1. FintechDashboard (tech-startup-branding)
**Theme**: Dark glass morphism, premium fintech feel
**Key Techniques**:
- Dark gradient background with animated aurora effect
- Glassmorphic cards with backdrop-blur
- 3D credit card with perspective tilt on hover
- Animated line chart with gradient fill (SVG)
- Real-time transaction feed with staggered spring animations
- Animated number counters with spring physics
- Tab switching with layout animations

### 2. FashionStore (fashion-ecommerce)
**Theme**: Minimalist luxury, editorial layout
**Key Techniques**:
- Product image with color-matched gradient layers (no emoji)
- Smooth color palette transition when switching variants
- Size guide with elegant animated overlay
- Wishlist heart with burst animation
- Cart slide-up with spring physics
- Product gallery with smooth crossfade
- Parallax-feel product scroll

### 3. CosmeticCampaign (cosmetic-marketing)
**Theme**: Organic luxury, nature-inspired with soft gradients
**Key Techniques**:
- Full-width hero with animated gradient mesh
- Ingredient cards with glass morphism hover
- Before/After comparison slider (drag interaction)
- Animated progress bar for skincare routine
- Review carousel with 3D rotation
- Floating botanical elements with infinite animation
- Email capture with satisfying success confetti

### 4. EdutechPlatform (edutech-platform)
**Theme**: Gamified learning, playful but professional
**Key Techniques**:
- Animated XP bar with level indicator
- Course cards with progress rings (animated SVG)
- Interactive quiz with celebrate animation on correct
- AI chat with typing indicator animation
- Achievement badges with unlock animation
- Streak counter with fire particle effect (CSS)
- Smooth tab transitions with shared layout

### 5. HealthcareApp (healthcare-app)
**Theme**: Calm, trustworthy, medical-grade clean
**Key Techniques**:
- Pulsing "available now" indicators
- Step-by-step booking flow with progress bar
- Doctor cards with smooth selection animation
- Video call UI with realistic controls
- Time slot grid with availability heat map feel
- Calming gradient transitions between views
- Confirmation with gentle check animation

### 6. RestaurantFranchise (restaurant-franchise)
**Theme**: Warm, appetizing, fast-casual vibes
**Key Techniques**:
- Menu items with appetizing gradient thumbnails (no emoji)
- Category tabs with smooth underline indicator
- Cart with spring-physics slide-up panel
- Order progress timeline with step animation
- Quantity stepper with scale bounce
- Menu item hover with subtle scale + shadow
- Order confirmation with confetti burst

### 7. SaasDashboard (saas-b2b-dashboard)
**Theme**: Professional dark sidebar, data-rich
**Key Techniques**:
- Animated donut chart (SVG segments)
- Area/line chart with animated path draw
- Sparkline mini-charts in metric cards
- Data table with hover row highlight + sort animations
- Real-time notification pulse
- KPI cards with animated delta arrows
- Sidebar with active indicator animation

### 8. RealEstatePlatform (real-estate-platform)
**Theme**: Premium, spacious, architectural
**Key Techniques**:
- Immersive 3D tour viewer with room hotspots
- Floor plan cards with animated measurement lines
- Property comparison carousel
- Lead form with floating labels
- Image gallery with ken burns effect (CSS)
- Animated map pin placeholder
- Trust badges with staggered entrance

## Execution Flow

### Phase 1: Parallel Batch 1 (4 prototypes)
Spawn 4 portfolio-prototype agents in parallel:
- FintechDashboard + SaasDashboard (both web/dashboard type)
- FashionStore + RestaurantFranchise (both e-commerce type)

### Phase 2: Parallel Batch 2 (4 prototypes)
Spawn 4 portfolio-prototype agents in parallel:
- EdutechPlatform + HealthcareApp (both web/app type)
- CosmeticCampaign + RealEstatePlatform (both marketing type)

### Phase 3: QA Validation
Spawn portfolio-qa to verify:
- TypeScript compilation passes
- Build succeeds
- No runtime errors in prototype components

### Phase 4: Report
Summarize changes per prototype:
- Lines of code before/after
- New techniques used
- Visual improvements made

## Agent Spawn Template

For each prototype, spawn portfolio-prototype agent with:
```
Upgrade the [PrototypeName] prototype at:
src/components/portfolio/prototypes/[dir]/[PrototypeName].tsx

Current state: [describe current code]

Required upgrades:
- [Technique 1]
- [Technique 2]
- [Technique 3]

Design theme: [theme description]
Category: [web|ecommerce|marketing]

Keep the same component name and props interface.
The component must support both desktop and mobile device modes.
Replace all emoji placeholders with gradient shapes or SVG illustrations.
Minimum 400 lines with at least 5 interactive states.
```
