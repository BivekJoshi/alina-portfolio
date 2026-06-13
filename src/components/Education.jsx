import { education, languages, interests } from '../data/profile'

export default function Education() {
  return (
    <section id="education" className="section section--alt education">
      <div className="container education__grid">
        <div className="education__main">
          <div className="section__head section__head--left reveal">
            <span className="section__kicker">Background</span>
            <h2 className="section__title">Education</h2>
          </div>

          <ul className="edu-list">
            {education.map((e) => (
              <li className="edu-list__item reveal" key={e.degree}>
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
              </li>
            ))}
          </ul>
        </div>

        <aside className="education__side">
          <div className="panel reveal">
            <h3 className="panel__title">Languages</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="lang-list__name">{l.name}</span>
                  <span className="lang-list__level">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel reveal">
            <h3 className="panel__title">Interests</h3>
            <ul className="chiplist">
              {interests.map((i) => (
                <li key={i} className="pill">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
