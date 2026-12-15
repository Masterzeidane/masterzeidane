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

**`components/Nav.tsx`**: plain links to the sections. No animation, on purpose.

**`lib/useCanHover.ts`**: a hook that answers "does this device have a mouse that can hover?" using `matchMedia("(hover: hover) and (pointer: fine)")`. Phones answer no, so the magnetic pull and card hover stay off there.

## The five effects

### 1. Word-by-word headline (`components/WordReveal.tsx`)

The headline is split into words. Each word sits inside a span with `overflow: hidden` (the mask) and starts 110% below the line, so it's invisible. The parent has `staggerChildren: 0.06`, which starts each child's animation 60 ms after the one before, so the words rise one after another.

It only animates `transform` (the `y` movement). The browser can move an already-painted layer on the GPU without recalculating the page layout, which is why it stays smooth on a phone. Animating `top` or `width` forces layout and paint on every frame.

With reduced motion on, the component returns a plain `<h1>` with no animation.

The space between words sits outside each mask span, not inside it. The first version put it inside, and the words ran together ("Softwareengineering"), because a browser drops a space at the very end of an inline-block.

### 2. Magnetic button (`components/MagneticButton.tsx`)

`x` and `y` are motion values: numbers Motion can animate without making React re-render. On every pointer move, the code measures the distance from the cursor to the button's centre. If the cursor is within 80 px of the button's edge, it sets the target to 30% of that distance, capped at 10 px (`clamp`); otherwise it sets the target to 0.

The cap matters. The first version had no cap, and a cursor resting on "Download CV" was also within 80 px of "View projects", so that button slid about 30 px sideways and covered the other one. Capping each button at 10 px, with a 24 px gap between them, means they can never touch.

`useSpring` follows those targets with a physics simulation instead of a fixed duration. `stiffness` is how hard the spring pulls, `damping` is how fast the wobble dies, and `mass` is how heavy the button feels. A spring keeps its current speed when the target changes mid-move, so a fast exit looks natural. A 300 ms tween would restart from zero speed.

It only runs when the device can hover and reduced motion is off.

### 3. Project card hover (`components/ProjectCard.tsx`)

Only the card has `whileHover="hover"`. The image and the label have their own variants with the same names (`rest`, `hover`), and Motion passes the parent's current state down to them. That's why one hover moves three things: the card lifts 4 px, the image scales to 1.05, and the label fades and slides in.

The image grows inside `.card-frame`, which has `overflow: hidden`, so the zoom is clipped to the frame. On phones or with reduced motion, no variants are passed, so the card stays still and the label is just visible.

### 4. Scroll reveal (`components/Reveal.tsx`)

Each section starts at `opacity: 0` and 16 px lower. `whileInView` uses the browser's IntersectionObserver to notice when the section enters the screen, then animates to full opacity and its normal position. `once: true` means it plays one time and never replays. `amount: 0.3` means it waits until 30% of the section is visible. With reduced motion, there's no movement, only a fade.

### 5. Stack marquee (`components/Marquee.tsx` and the bottom of `globals.css`)

Plain CSS, no JavaScript. The list is written twice in one row. The `@keyframes marquee` moves the row from `0` to `-50%` of its own width, which is exactly one copy. At the end, the second copy sits exactly where the first started, so jumping back to 0 can't be seen, and the loop looks endless. Hovering sets `animation-play-state: paused`. With reduced motion, the animation is off, the copy is hidden, and the items wrap onto lines.

The copy has `aria-hidden="true"` so screen readers read the list once.

## Questions you must answer before it goes live

Answer each one with no notes and no AI.

1. Which files have `"use client"`, and why does `app/page.tsx` not need it?
2. Why is animating `transform` and `opacity` smooth, while animating `top` or `width` is not?
3. How does `staggerChildren` make the words appear one after another? What would you see at 0.12?
4. What do `stiffness`, `damping` and `mass` each do? What happens with damping at 0?
5. How is a spring different from a 300 ms tween when the cursor leaves the button fast?
6. Why do the motion values `x` and `y` not cause React re-renders, and why does that matter here?
7. How does the card's hover reach the image and the label without them listening for hover?
8. Why is the zoomed image clipped?
9. What do `once` and `amount` change in the scroll reveal?
10. Why is the marquee list duplicated, and why exactly `-50%`?
11. What does a visitor see when `prefers-reduced-motion` is on? Go through all five effects.
12. What does `useCanHover` do on a phone, and why does it start as `false`?
13. Why did the headline words run together in the first version, and why does moving the space outside the mask fix it?
14. Why did the two hero buttons overlap in the first version, and what two changes stop it?

## Hands-on checks

- Change the stagger from 0.06 to 0.12 and predict the result before you look.
- Set `damping` to 3 in `MagneticButton.tsx` and explain the wobble.
- Make the marquee run the other way, from memory.
- Turn on reduced motion in your system settings and check all five effects.
- Rebuild `MagneticButton.tsx` from an empty file in 30 minutes.
