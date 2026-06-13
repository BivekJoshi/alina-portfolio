import { profile } from '../data/profile'

export default function Contact() {
  const items = [
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:${profile.phoneRaw}`,
      icon: (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
      ),
    },
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </>
      ),
    },
    {
      label: 'Office',
      value: profile.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`,
      icon: (
        <>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      ),
    },
  ]

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact__card reveal">
          <div className="contact__intro">
            <span className="section__kicker section__kicker--light">Get in Touch</span>
            <h2 className="contact__title">Let&rsquo;s discuss your case</h2>
            <p className="contact__sub">
              Whether you need representation, advice, or a second opinion, I&rsquo;m here to help.
              Reach out and I&rsquo;ll respond promptly to arrange a consultation.
            </p>

            <div className="contact__actions">
              <a className="btn btn--gold" href={`mailto:${profile.email}`}>
                Email Me
              </a>
              <a className="btn btn--outline-gold" href={`tel:${profile.phoneRaw}`}>
                Call Now
              </a>
            </div>
          </div>

          <ul className="contact__list">
            {items.map((it) => (
              <li key={it.label}>
                <a href={it.href} target={it.label === 'Office' ? '_blank' : undefined} rel="noreferrer">
                  <span className="contact__icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {it.icon}
                    </svg>
                  </span>
                  <span className="contact__detail">
                    <small>{it.label}</small>
                    <strong>{it.value}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
