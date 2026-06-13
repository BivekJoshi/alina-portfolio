import { achievements } from '../data/profile'

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__kicker">Leadership &amp; Recognition</span>
          <h2 className="section__title">Achievements &amp; Engagements</h2>
          <p className="section__sub">
            Beyond the courtroom — a commitment to civic leadership and community service.
          </p>
        </div>

        <div className="achievements__grid">
          {achievements.map((a, i) => (
            <article
              className="achieve reveal"
              key={a.title}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="achieve__year">{a.year}</span>
              <h3 className="achieve__title">{a.title}</h3>
              <p className="achieve__detail">{a.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
