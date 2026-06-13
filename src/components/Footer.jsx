import { profile, navLinks } from '../data/profile'
import { Reveal } from '../animations/motion'

export default function Footer() {
  const year = 2026

  return (
    <footer className="footer">
      <Reveal as="div" className="container footer__inner" amount={0.3}>
        <div className="footer__brand">
          <strong>{profile.name}</strong>
          <span>{profile.title} · Kathmandu, Nepal</span>
        </div>

        <nav className="footer__nav">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <p className="footer__copy">
          &copy; {year} {profile.name}. All rights reserved.
        </p>
      </Reveal>
    </footer>
  )
}
