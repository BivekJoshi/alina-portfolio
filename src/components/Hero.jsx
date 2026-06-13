import { lazy, Suspense, useState } from 'react'
import { motion } from 'motion/react'
import { profile } from '../data/profile'
import { CountUp } from '../animations/motion'
import { fadeUp, fadeRight, stagger } from '../animations/variants'

// 3D scene is heavy (three.js) — load it as a separate chunk after paint.
const HeroScene = lazy(() => import('../three/HeroScene'))

// Derive initials from the name for the image fallback avatar.
const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .slice(0, 2)
  .join('')
  .toUpperCase()

const EASE = [0.22, 1, 0.36, 1]

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)
  // Skip the 3D scene for reduced-motion users and very small / low-power screens.
  const [show3D] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return !reduced && window.innerWidth > 640
  })

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      {show3D && (
        <Suspense fallback={null}>
          <div className="hero__canvas" aria-hidden="true">
            <HeroScene />
          </div>
        </Suspense>
      )}
      <ScalesWatermark />

      <div className="hero__inner">
        <motion.div
          className="hero__content"
          variants={stagger(0.12, 0.15)}
          initial="hidden"
          animate="show"
        >
          <motion.span className="hero__eyebrow" variants={fadeUp}>
            {profile.subtitle}
          </motion.span>
          <motion.h1 className="hero__name" variants={fadeUp}>
            {profile.name}
          </motion.h1>
          <motion.p className="hero__role" variants={fadeUp}>
            {profile.title} &mdash; Legal Counsel
          </motion.p>
          <motion.p className="hero__tagline" variants={fadeUp}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__actions" variants={fadeUp}>
            <motion.a
              className="btn btn--gold"
              href="#contact"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
              Request a Consultation
            </motion.a>
            <motion.a
              className="btn btn--ghost"
              href="#experience"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
              View Experience
            </motion.a>
          </motion.div>

          <motion.ul className="hero__meta" variants={fadeUp}>
            <li>
              <span>Based in</span>
              {profile.location}
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero__portrait"
          variants={fadeRight}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
        >
          <motion.div
            className="hero__portrait-frame"
            initial={{ rotate: -1.5 }}
            animate={{ rotate: [-1.5, 1, -1.5] }}
            transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
            whileHover={{ scale: 1.02, rotate: 0 }}
          >
            {imgFailed ? (
              <div className="hero__avatar-fallback" aria-label={profile.name}>
                <span>{initials}</span>
              </div>
            ) : (
              <img
                src={profile.photo}
                alt={`${profile.name}, ${profile.title}`}
                width="420"
                height="500"
                loading="eager"
                onError={() => setImgFailed(true)}
              />
            )}
          </motion.div>
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 16 }}
          >
            <strong>LL.M.</strong>
            <span>Master of Laws</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero__stats"
        variants={stagger(0.1, 0.4)}
        initial="hidden"
        animate="show"
      >
        {profile.stats.map((s) => (
          <motion.div className="hero__stat" key={s.label} variants={fadeUp}>
            <strong>
              <CountUp value={s.value} />
            </strong>
            <span>{s.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

// Large, slowly drifting scales-of-justice watermark for gravitas.
function ScalesWatermark() {
  return (
    <motion.svg
      className="hero__watermark"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 0.05, scale: 1, y: [0, -12, 0] }}
      transition={{
        opacity: { duration: 1.2 },
        scale: { duration: 1.2 },
        y: { duration: 11, ease: 'easeInOut', repeat: Infinity },
      }}
    >
      <path d="M12 3v18" />
      <path d="M7 21h10" />
      <path d="M5 7h14" />
      <path d="m5 7-3 6a3 3 0 0 0 6 0Z" />
      <path d="m19 7-3 6a3 3 0 0 0 6 0Z" />
      <path d="M12 3a2 2 0 0 0-2 2 2 2 0 0 0 2 2 2 2 0 0 0 2-2 2 2 0 0 0-2-2Z" />
    </motion.svg>
  )
}
