# Landing Page Improvements — Design Spec
**Date:** 2026-06-20  
**Status:** Approved

---

## Overview

Four targeted improvements to the portfolio landing page:
1. Hero section: scroll-scrubbed video background
2. Projects carousel: larger landscape cards
3. Page smoothness: fix scroll capture conflict
4. Technology section: AI & Automation modal

---

## 1. Hero — Scroll-Scrubbed Video Background

### Goal
Replace the plain transparent Hero background with a cinematic scroll-driven video experience using the two existing video files in `/public`.

### Behavior
- `metade-1.mp4`: plays on load, autoplay + muted + loop, fills the Hero background
- `metade-2.mp4`: preloaded silently, hidden initially
- When scroll progress within the Hero wrapper exceeds ~2%:
  - Crossfade from video1 → video2 (~200ms transition)
  - video2 is **paused** and its `currentTime` is set to `progress * video.duration` on every scroll tick (scrubbing)
  - Gives the "robot returning" effect frame-by-frame synced to scroll
- When scroll reaches 100% of the wrapper, the page unlocks and the user continues scrolling normally

### DOM Structure
```
<div ref={wrapperRef} style="height: 300vh; position: relative">        ← scroll room
  <div style="position: sticky; top: 0; height: 100vh; overflow: hidden">
    <video id="v1" autoPlay muted loop playsInline />                    ← metade-1
    <video id="v2" muted playsInline style="opacity: 0" />               ← metade-2
    <div style="gradient overlay for text legibility" />
    <div> {text content + CTAs} </div>
  </div>
</div>
```

### Scroll Tracking
- `useScroll({ target: wrapperRef, offset: ['start start', 'end end'] })` from Framer Motion
- `useMotionValueEvent(scrollYProgress, 'change', (p) => { ... })` to update `video.currentTime`
- Crossfade threshold: `p > 0.02` triggers fade
- Scrub formula: `video2.currentTime = (p - 0.02) / 0.98 * video2.duration`

### Visual treatment
- Both videos: `object-fit: cover`, `width: 100%`, `height: 100%`, `position: absolute`, `inset: 0`
- Overlay: `linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.5) 100%)`
- Text and CTAs maintain current design, z-index above videos

### Edge Cases
- Videos must be `preload="auto"` or `preload="metadata"` to allow `currentTime` scrubbing
- If `video2.duration` is `NaN` (not yet loaded), skip scrub update silently
- On mobile: scrubbing still works via touch scroll through Lenis

---

## 2. Projects Carousel — Landscape Cards

### Goal
Make carousel cards wider and more cinematic (landscape format).

### Changes to `focus-rail.tsx`
| Property | Before | After |
|---|---|---|
| Card width | `300px` | `560px` |
| Card aspect ratio | `3/4` (portrait) | `16/9` (landscape) |
| Card height | ~400px | ~315px |
| X offset per slot | `offset * 340` | `offset * 600` |
| Container height | `h-[560px]` | `h-[520px]` |
| Rail height | `h-[310px]` | `h-[340px]` |
| `max-w` on rail | `max-w-5xl` | `max-w-6xl` |

- Gradient fade stays at bottom of card (for title text)
- Card title overlay remains at bottom-left
- Shadow/blur treatment on side cards unchanged

---

## 3. Smoothness Fix

### Root Cause
`FocusRail` has an `onWheel` handler that intercepts scroll events before Lenis processes them. This breaks Lenis's smooth scroll pipeline and causes a "stuck/janky" feeling when the user scrolls over the Projects section.

### Fix
Remove the `onWheel` handler entirely from `FocusRail`. Navigation remains available via:
- Drag/swipe (existing, works well)
- Prev/Next buttons (existing)
- Keyboard arrows (existing)

No other changes needed for smoothness.

---

## 4. Technology Section — AI & Automation Modal

### Goal
Surface a second set of technologies (AI/automation stack) in the existing Technology section without cluttering the main grid.

### Trigger
A pill button at the bottom of the tech grid:
```
[ IA & Automação + ]
```
- Styled minimally: border `1px solid var(--border)`, background transparent, accent color text
- Hover: `background: var(--accent-dim)`

### Modal Content
Backdrop: `backdrop-filter: blur(12px)`, dark overlay `rgba(0,0,0,0.6)`, closes on backdrop click or `Esc`

Grid 2×2 inside the modal, each cell:
- Large icon (40px) with brand color
- Tech name (`0.9rem`, `var(--fg)`)
- Role badge (same pill style as existing TechCard)

| Tech | Icon | Brand Color | Role |
|---|---|---|---|
| Python | `SiPython` | `#3776ab` | Backend |
| Node.js | `SiNodedotjs` | `#339933` | Backend |
| OpenAI | `SiOpenai` | `#ffffff` (dark) / `#111` (light) | AI |
| n8n | `SiN8n` | `#ea4b71` | Automation |

### Animation
- Open: `scale: 0.94 → 1`, `opacity: 0 → 1`, duration `0.22s`, ease `[0.16, 1, 0.3, 1]`
- Close: reverse
- Implemented with Framer Motion `AnimatePresence`

---

## Files to Change

| File | Change |
|---|---|
| `src/components/Hero.tsx` | Full rewrite — sticky wrapper + dual video + scroll scrub |
| `src/components/ui/focus-rail.tsx` | Remove `onWheel`, update card dimensions and offsets |
| `src/components/Technology.tsx` | Add modal state + button + `AIModal` component |

No new files needed — all changes are contained within existing components.

---

## Out of Scope
- Changes to Navigation, Process, Contact, IntroOverlay
- Adding new projects to carousel
- Changing the color theme or CSS variables
- Any backend/API changes
