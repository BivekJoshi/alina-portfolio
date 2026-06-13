import { useEffect, useRef } from 'react'
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { fadeUp, scaleIn, stagger, VIEWPORT } from './variants'

// =============================================================
//  Reusable motion components (scroll reveal, stagger, count-up)
//  Variants live in ./variants.js
// =============================================================

/**
 * Reveal — fades/slides an element in the first time it scrolls into view.
 * Use `as` to pick the rendered tag (div, section, article, h2, …).
 */
export function Reveal({
  as = 'div',
  variants = fadeUp,
  amount,
  className,
  children,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { once: true, amount } : VIEWPORT}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/**
 * StaggerGroup — a container whose StaggerItem children reveal in sequence.
 */
export function StaggerGroup({
  as = 'div',
  childDelay = 0.12,
  delayChildren = 0,
  amount,
  className,
  children,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      variants={stagger(childDelay, delayChildren)}
      initial="hidden"
      whileInView="show"
      viewport={amount ? { once: true, amount } : VIEWPORT}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({ as = 'div', variants = fadeUp, className, children, ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp className={className} variants={variants} {...rest}>
      {children}
    </Comp>
  )
}

/**
 * TiltCard — a card that tilts in 3D toward the cursor (fun, tactile hover),
 * while still revealing on scroll via the inherited stagger variant.
 */
export function TiltCard({ as = 'article', className, children, max = 9, ...rest }) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 150, damping: 18 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      variants={scaleIn}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/**
 * CountUp — animates a numeric stat from 0 → target the first time it's seen.
 * Non-numeric values (e.g. "LL.M.", "JCI") render as-is.
 */
export function CountUp({ value, duration = 1.4 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const mv = useMotionValue(0)

  const match = /^(\d+)(.*)$/.exec(value)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''

  useEffect(() => {
    if (target === null || !inView) return
    const controls = animate(mv, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, target, suffix, duration, mv])

  if (target === null) return <span>{value}</span>
  return <span ref={ref}>{`0${suffix}`}</span>
}
