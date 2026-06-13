// =============================================================
//  Shared Framer Motion variants (no components → fast-refresh safe)
// =============================================================

export const EASE = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: EASE } },
}

export const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.65, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
}

// Parent container that staggers its children's reveal.
export const stagger = (childDelay = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: childDelay, delayChildren } },
})

// Default viewport — animate once, when ~18% is on screen.
export const VIEWPORT = { once: true, amount: 0.18 }
