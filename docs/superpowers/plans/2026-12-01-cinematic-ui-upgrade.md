# Cinematic UI Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the website into a "different world" with world-class, smooth UI and cinematic interactions.

**Architecture:** 
- Keep Next.js structure.
- Introduce Three.js/React Three Fiber for the hero's cinematic centerpiece.
- Use GSAP + ScrollTrigger for scroll-based "buttery" transitions.
- Use Framer Motion for component-level subtle animations.
- Refine existing UI with modern spacing, typography, and layered visuals.

**Tech Stack:**
- React Three Fiber / Three.js (for cinematic 3D)
- GSAP + ScrollTrigger (for scroll-based cinematic animations)
- Framer Motion (for smooth component transitions)
- MUI (existing, for layout/accessibility)
- Tailwind (adding for rapid styling)

**Spec:** Current codebase at [E:\Neuroculas\NEUROCULAS\.claude\worktrees\cinematic-ui-upgrade](.)

## Global Constraints
- Must remain highly performant (maintain Lighthouse score).
- Smooth scroll must feel natural, not jarring.
- Must work on mobile (graceful degradation).
- Do not lose existing functionality (Contact, Pricing).

## Review Focus
1. Mobile performance: Ensure cinematic animations don't tank frame rate.
2. Accessibility: Ensure motion doesn't hinder screen readers/users with motion sensitivity (prefers-reduced-motion).
3. SEO: JSON-LD and meta tags must remain perfectly intact.
4. Loading states: Prevent "pop-in" of 3D elements.
5. Touch/Scroll input: Ensure scroll-based animation feels good on touch devices.

---

### Task 1: Setup Animation Frameworks & Design Tokens
**Status: Complete**

### Task 2: Implement Smooth Cinematic Scroll
**Files:**
- Modify: `pages/_app.js`
- Create: `hooks/useSmoothScroll.js`

**Interfaces:**
- Produces: Global scroll experience.

- [ ] **Step 1: Create `hooks/useSmoothScroll.js`**
- [ ] **Step 2: Integrate into `pages/_app.js`**
- [ ] **Step 3: Commit**

### Task 3: Build Cinematic Hero (WebGL)
**Files:**
- Create: `components/CinematicHero.js`
- Modify: `pages/index.js`

- [ ] **Step 1: Implement `CinematicHero.js`**
- [ ] **Step 2: Replace in `pages/index.js`**
- [ ] **Step 3: Commit**

### Task 4: Scroll-Triggered Cinematic Transitions
**Files:**
- Modify: `components/Products.js`, `components/Features.js`, `components/Pricing.js`

- [ ] **Step 1: Add GSAP animations**
- [ ] **Step 2: Commit**

### Task 5: Final Review & Polish
- [ ] **Step 1: Audit all sections**
- [ ] **Step 2: Commit**
