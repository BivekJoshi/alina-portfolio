import { education, languages, interests } from '../data/profile'
import { Reveal, StaggerGroup, StaggerItem } from '../animations/motion'
import { fadeLeft, fadeRight, fadeUp } from '../animations/variants'

export default function Education() {
  return (
    <section id="education" className="section section--alt education">
      <div className="container education__grid">
        <div className="education__main">
          <Reveal className="section__head section__head--left">
            <span className="section__kicker">Background</span>
            <h2 className="section__title">Education</h2>
          </Reveal>

          <StaggerGroup as="ul" className="edu-list" childDelay={0.12} amount={0.1}>
            {education.map((e) => (
              <StaggerItem
                as="li"
                className="edu-list__item"
                key={e.degree}
                variants={fadeLeft}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span className="edu-list__year">{e.year}</span>
                <div className="edu-list__body">
                  <h3>{e.degree}</h3>
                  <p>{e.institute}</p>
                  <small>{e.board}</small>
                </div>
                <svg className="edu-list__mark" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22 10 12 5 2 10l10 5 10-5Z M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <aside className="education__side">
          <Reveal className="panel" variants={fadeRight}>
            <h3 className="panel__title">Languages</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="lang-list__name">{l.name}</span>
                  <span className="lang-list__level">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="panel" variants={fadeRight}>
            <h3 className="panel__title">Interests</h3>
            <StaggerGroup as="ul" className="chiplist" childDelay={0.07}>
              {interests.map((i) => (
                <StaggerItem
                  as="li"
                  key={i}
                  className="pill"
                  variants={fadeUp}
                  whileHover={{ y: -3, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  {i}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </aside>
      </div>
    </section>
  )
}
