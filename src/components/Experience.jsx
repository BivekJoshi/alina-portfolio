import { experience, courses } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__kicker">Career</span>
          <h2 className="section__title">Professional Experience</h2>
          <p className="section__sub">
            A track record of representing clients and managing matters end to end.
          </p>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article
              className={`timeline__item reveal ${job.current ? 'is-current' : ''}`}
              key={job.role + job.org}
            >
              <div className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card">
                <div className="timeline__top">
                  <h3>{job.role}</h3>
                  {job.current && <span className="badge badge--live">Current</span>}
                </div>
                <p className="timeline__org">
                  {job.org} <span>· {job.location}</span>
                </p>
                <p className="timeline__period">{job.period}</p>
                <ul className="timeline__points">
                  {job.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="courses reveal">
          <h3 className="courses__title">Training &amp; Professional Development</h3>
          <div className="courses__grid">
            {courses.map((c) => (
              <span className="courses__item" key={c}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
