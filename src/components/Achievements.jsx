import { achievements } from '../data/profile'
import { Reveal, StaggerGroup, TiltCard } from '../animations/motion'

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__kicker">Leadership &amp; Recognition</span>
          <h2 className="section__title">Achievements &amp; Engagements</h2>
          <p className="section__sub">
            Beyond the courtroom — a commitment to civic leadership and community service.
          </p>
        </Reveal>

        <StaggerGroup className="achievements__grid" childDelay={0.12} amount={0.1}>
          {achievements.map((a) => (
            <TiltCard className="achieve" key={a.title} max={7}>
              <span className="achieve__year">{a.year}</span>
              <h3 className="achieve__title">{a.title}</h3>
              <p className="achieve__detail">{a.detail}</p>
            </TiltCard>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
