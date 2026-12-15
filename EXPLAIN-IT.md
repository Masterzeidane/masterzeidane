# Explain it before it goes live

This branch (`animated-portfolio`) is the new portfolio. It does not go live until you can answer every question at the bottom of this file out loud, with no notes and no AI. Read each file next to its explanation here. Change one number in each effect and watch what happens.

To run it on your laptop:

```
npm install
npm run dev
```

Then open http://localhost:3000.

## How the project is laid out

**`package.json`**: the list of libraries the site needs (Next.js, React, Motion, TypeScript) and the commands `dev` and `build`. `npm install` reads it.

**`vercel.json`**: tells Vercel this is a Next.js app. The old site was a single `index.html`, so the Vercel project was set to "Other". This file overrides that for deployments from this code.

**`next.config.ts`, `tsconfig.json`**: settings for Next.js and TypeScript. Both are almost empty defaults. `@/` in imports means "the project root", set in `tsconfig.json`.

**`lib/content.ts`**: every word and link on the site. Components read from here, so editing text never means editing a component. Everything marked `PLACEHOLDER` is yours to fill in.

**`app/layout.tsx`**: wraps every page. Loads the two fonts with `next/font` (downloaded at build time and served from your own site) and sets the page title.

**`app/page.tsx`**: the home page, five sections in order: hero, projects, about, CV, contact. It is a server component: no `"use client"`, so it becomes plain HTML on the server. It only imports the small animated parts that run in the browser.

**`app/projects/deedtracker/page.tsx`**: your case study page. Only headings and placeholders. You write the 300 words.

**`app/globals.css`**: all the styling, with the colours from your current site. The marquee animation and the reduced-motion rules are at the bottom.

**`components/Nav.tsx`**: the sticky top nav and its stretchy pill (effect 6 below).

**`lib/springs.ts`**: the six spring presets every animation uses (see below).

**`lib/useCanHover.ts`**: a hook that answers "does this device have a mouse that can hover?" using `matchMedia("(hover: hover) and (pointer: fine)")`. Phones answer no, so the magnetic pull and card hover stay off there.

## The spring presets (`lib/springs.ts`)

Every animation uses one of seven springs. A spring has no duration: Motion simulates a weight on a spring until it stops. `stiffness` is how hard the spring pulls toward the target, and `damping` is the friction that slows it down. More stiffness means faster; less damping means more bounce.

| Name | Stiffness / damping | Used for |
|---|---|---|
| follow | 900 / 50 | the magnetic buttons tracking the cursor: fast, almost no overshoot |
| settle | 280 / 22 | headline words landing, buttons springing home, card lift: one small overshoot |
| soft | 260 / 24 | sections and the card image: gentle |
| pop | 520 / 16 | skill chips and the card label: quick and bouncy |
| lead | 620 / 36 | the front edge of the nav pill |
| trail | 190 / 19 | the back edge of the nav pill |
| press | 550 / 30 | buttons and cards shrinking when pressed: settles in about 120 ms |

The marquee is the one thing that is not a spring. It never stops or lands, so it moves at a steady speed (`linear`) on purpose.

## The effects

### 1. Word-by-word headline (`components/WordReveal.tsx`)

The headline is split into words. Each word sits inside a span with `overflow: hidden` (the mask) and starts 110% below the line, so it's invisible. The parent has `staggerChildren: 0.06`, which starts each child's animation 60 ms after the one before, so the words rise one after another. Each word lands with the `settle` spring, which overshoots a little; the mask has a bit of padding so the tops of letters aren't cut off during that overshoot.

It only animates `transform` (the `y` movement). The browser can move an already-painted layer on the GPU without recalculating the page layout, which is why it stays smooth on a phone. Animating `top` or `width` forces layout and paint on every frame.

The space between words sits outside each mask span, not inside it. The first version put it inside, and the words ran together ("Softwareengineering"), because a browser drops a space at the very end of an inline-block.

### 2. Magnetic button (`components/MagneticButton.tsx`)

`x` and `y` are motion values: numbers Motion can animate without making React re-render. On every pointer move, the code measures the distance from the cursor to the button's resting centre. If the cursor is within 80 px of the button's edge, it animates `x` and `y` to 30% of that distance, capped at 10 px (`clamp`), with the `follow` spring. When the cursor moves away, they go back to 0 with the `settle` spring, so the button overshoots once and settles. Pressing the button squashes it to 96% (`whileTap`), and letting go springs it back with `settle`.

Each new `animate()` call starts from the current position and speed, so a fast flick never jumps. That is the big difference from a fixed 300 ms tween, which would restart at zero speed every time.

The cap matters. The first version had no cap, and a cursor resting on "Download CV" was also within 80 px of "View projects", so that button slid about 30 px sideways and covered the other one. Capping each button at 10 px, with a 24 px gap between them, means they can never touch.

It only runs when the device can hover and reduced motion is off.

### 3. Project card hover (`components/ProjectCard.tsx`)

Only the card has `whileHover="hover"`. The image and the label have their own variants with the same names (`rest`, `hover`), and Motion passes the parent's current state down to them. That's why one hover moves three things: the card lifts 4 px (`settle`), the image scales to 1.05 (`soft`), and the label pops in (`pop`). Each variant carries its own spring, so the three parts move at different speeds.

The image grows inside `.card-frame`, which has `overflow: hidden`, so the zoom is clipped to the frame. On phones or with reduced motion, no variants are passed, so the card stays still and the label is just visible. Real screenshots load with `loading="lazy"`, so the browser fetches them only when they're about to scroll into view.

### 4. Section entrances (`components/Reveal.tsx`)

`RevealGroup` wraps a section. It uses `whileInView`, which runs on the browser's IntersectionObserver, to notice when the section enters the screen. `once: true` means it plays one time and never replays. `amount: 0.2` means it waits until 20% of the section is visible. Then `staggerChildren: 0.08` starts each `RevealItem` inside it 80 ms after the one before. Each item fades in and rises 16 px with the `soft` spring. `RevealChip` is the same idea for the skill chips, but they pop in (scale from 0.9 with `pop`).

The items never watch the screen themselves. They only have variants named `hidden` and `visible`, and the group passes its state down, even through plain HTML elements like `<ol>` and `<li>` in between.

### 5. Stack marquee (`components/Marquee.tsx` and the bottom of `globals.css`)

Plain CSS, no JavaScript. The list is written twice in one row. The `@keyframes marquee` moves the row from `0` to `-50%` of its own width, which is exactly one copy. At the end, the second copy sits exactly where the first started, so jumping back to 0 can't be seen, and the loop looks endless. Hovering sets `animation-play-state: paused`.

The copy has `aria-hidden="true"` so screen readers read the list once.

### 6. Stretchy nav pill (`components/Nav.tsx`)

The nav sticks to the top of the page. A scroll spy (an IntersectionObserver watching a thin band across the middle of the screen) works out which section you're reading and marks its link as active.

The pill under that link is described by two motion values: `left` (its left edge) and `right` (its right edge). When the active link changes, each edge animates with its own spring. Moving right, the right edge uses `lead` (fast) and the left edge uses `trail` (slow), so the pill stretches toward the new link and then its back catches up. Moving left, the roles swap.

To keep it to `transform` only, the pill is a 1 px wide bar. It is moved with `translateX(left)` and stretched with `scaleX(right - left)`, with `transform-origin` on its left side. `useTransform` works out the width from the two edges every time either one moves.

On resize, or when the fonts finish loading, the links change width, so the pill snaps to the new place without animating.

### 7. Hero fade and press feedback (`components/HeroFade.tsx`, `components/PressLink.tsx`)

The availability line and the two hero buttons come in just after the headline: each fades in, clears from a 2 px blur and rises 16 px, starting 0.35 s and 0.45 s after load, so the headline, the line and the buttons read as one sequence. Opacity and blur use a short ease-out tween (`fade`), because a fade has no weight to overshoot; the rise uses the `soft` spring.

Every button now answers a press: buttons shrink to 97% and project cards to 98.5% on the quick `press` spring (550/30), then spring back. `PressLink` sets `initial={{ transform: "scale(1)" }}` because without a resting transform Motion would start the first press from `scale(0)`.

Most of the motion is now written as `transform` strings ("translateY(16px)", "scale(0.97)") instead of Motion's `y` and `scale` shorthands. A string runs on the browser's compositor thread; a shorthand is recalculated by JavaScript every frame. The magnetic button keeps shorthands, because its `x` and `y` follow the cursor as shorthands and a string would overwrite them.

The marquee now pauses when it's off screen (`useInView` sets `data-paused`), and sections stop 72 px below the top when a nav link scrolls to them, so the sticky nav never covers their titles.

### 8. Animate UI components (`@animate-ui/react`)

Three ready-made components from the Animate UI library, built on Motion:

- **Scroll progress** (`components/Nav.tsx`): a 2 px accent line along the bottom of the nav grows from left to right as you scroll down the page. `ScrollProgressProvider global` reads the page's scroll position (0 at the top, 1 at the bottom) with Motion's `useScroll`, smooths it with the `follow` spring, and `ScrollProgress mode="scaleX"` stretches the line with `scaleX`, a transform.
- **Card tilt** (`components/ProjectCard.tsx`): `Tilt` measures where the mouse is over the card, from -1 to 1 on each axis, and turns `TiltContent` up to 6 degrees toward it with `rotateX` and `rotateY`, on the `follow` spring. `perspective: 900px` is what makes the rotation look 3D: the smaller the number, the stronger the effect. `maxTilt` is 0 on touch screens and with reduced motion.
- **Sliding labels** (`app/page.tsx`): `SlidingText` puts a hidden copy of the label just above it. On hover, both slide down together, so the label leaves through the bottom and the copy takes its place. The outer span has `overflow: clip`, which hides whatever is outside the line. The copy has `aria-hidden`, so screen readers read the label once.

## Reduced motion

When the visitor's system asks for less motion (`prefers-reduced-motion`), every transition becomes `duration: 0`, so things are simply there: the headline appears at once, sections and chips appear without moving, the nav pill jumps, the magnetic pull and card hover are off, and the marquee stops and wraps onto lines. `globals.css` also forces anything marked `data-reveal` to be visible, for the moment before JavaScript loads.

The components keep the same markup with reduced motion on, instead of rendering a plain `<div>`. The server can't know the visitor's setting, so it always sends the hidden version. If the browser then rendered different markup, React would keep the server's hidden inline styles, and the content could stay invisible.

## The CV section

It reads from `timeline` and `skillGroups` in `lib/content.ts`, copied from your CV. The timeline is an `<ol>` because it is a real sequence in time. Dates use `font-variant-numeric: tabular-nums`, so the digits line up. The Download button appears once `cvPdfPath` is set.

## Questions you must answer before it goes live

Answer each one with no notes and no AI.

1. Which files have `"use client"`, and why does `app/page.tsx` not need it?
2. Why is animating `transform` and `opacity` smooth, while animating `top` or `width` is not?
3. How does `staggerChildren` make the words appear one after another? What would you see at 0.12?
4. What do `stiffness`, `damping` and `mass` each do? What happens with damping at 0?
5. How is a spring different from a 300 ms tween when the cursor leaves the button fast?
6. Why do the motion values `x` and `y` not cause React re-renders, and why does that matter here?
7. How does the card's hover reach the image and the label without them listening for hover? Why does each part have a different spring?
8. Why is the zoomed image clipped?
9. What do `once`, `amount` and `staggerChildren` change in the section entrances?
10. Why is the marquee list duplicated, and why exactly `-50%`?
11. What does a visitor see when `prefers-reduced-motion` is on? Go through every effect. Why do the components keep the same markup instead of rendering a plain `<div>`?
12. What does `useCanHover` do on a phone, and why does it start as `false`?
13. Why did the headline words run together in the first version, and why does moving the space outside the mask fix it?
14. Why did the two hero buttons overlap in the first version, and what two changes stop it?
15. What do stiffness and damping each do? Why is `follow` (900/50) right for tracking the cursor but `pop` (520/16) right for a chip?
16. How does the nav pill stretch? Which edge uses `lead` and which uses `trail` when it moves right, and when it moves left?
17. Why is the pill a 1 px bar scaled with `scaleX` instead of a bar whose `width` is animated?
18. Why is the marquee the one animation that isn't a spring?
19. Why do the hero's subtitle and buttons use a tween for opacity and blur but a spring for the rise?
20. What's the difference between `transform: "translateY(16px)"` and Motion's `y: 16`, and why does the magnetic button still use `y`?
21. Why does a card shrink to 0.985 when pressed but a button to 0.97?
22. Why does the marquee pause when it's off screen, and how does the code know?
23. What does `perspective` do in the card tilt, and what happens if you make it smaller?
24. How does the scroll progress bar turn "how far down the page I am" into a line on screen? Which property changes?
25. How does `SlidingText` make the label look like it rolls over, and why can't you see the copy at rest?
26. What does a library component like Animate UI's save you, and what do you still need to understand before you ship it?

## Hands-on checks

- Change the stagger from 0.06 to 0.12 and predict the result before you look.
- Set `settle` damping to 5 in `lib/springs.ts` and explain the wobble.
- Swap `lead` and `trail` in `Nav.tsx` and describe how the pill changes.
- Make the marquee run the other way, from memory.
- Turn on reduced motion in your system settings and check all five effects.
- Rebuild `MagneticButton.tsx` from an empty file in 30 minutes.
