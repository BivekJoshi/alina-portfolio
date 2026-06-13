import { useState } from 'react'
import { profile } from '../data/profile'

// Derive initials from the name for the image fallback avatar.
const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .slice(0, 2)
  .join('')
  .toUpperCase()

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <ScalesWatermark />

      <div className="hero__inner">
        <div className="hero__content reveal">
          <span className="hero__eyebrow">{profile.subtitle}</span>
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">{profile.title} &mdash; Legal Counsel</p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn--gold" href="#contact">
              Request a Consultation
            </a>
            <a className="btn btn--ghost" href="#experience">
              View Experience
            </a>
          </div>

          <ul className="hero__meta">
            <li>
              <span>Based in</span>
              {profile.location}
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
          </ul>
        </div>

        <div className="hero__portrait reveal">
          <div className="hero__portrait-frame">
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
          </div>
          <div className="hero__badge">
            <strong>LL.M.</strong>
            <span>Master of Laws</span>
          </div>
        </div>
      </div>

      <div className="hero__stats">
        {profile.stats.map((s) => (
          <div className="hero__stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

// Large, very-low-opacity scales-of-justice watermark for gravitas.
function ScalesWatermark() {
  return (
    <svg
      className="hero__watermark"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v18" />
      <path d="M7 21h10" />
      <path d="M5 7h14" />
      <path d="m5 7-3 6a3 3 0 0 0 6 0Z" />
      <path d="m19 7-3 6a3 3 0 0 0 6 0Z" />
      <path d="M12 3a2 2 0 0 0-2 2 2 2 0 0 0 2 2 2 2 0 0 0 2-2 2 2 0 0 0-2-2Z" />
    </svg>
  )
}
