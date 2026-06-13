import { about, strengths, skills } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__intro reveal">
          <span className="section__kicker">Who I Am</span>
          <h2 className="section__title">{about.heading}</h2>
          <p className="about__lead">{about.lead}</p>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}

          <div className="about__skills">
            <h3>Core Competencies</h3>
            <ul className="chiplist">
              {skills.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="about__aside reveal">
          <h3>Professional Strengths</h3>
          <ul className="ticklist">
            {strengths.map((s) => (
              <li key={s}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="m5 12 5 5L20 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {s}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
