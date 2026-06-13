import { practiceAreas } from '../data/profile'
import { Icon } from './Icons'

export default function Practice() {
  return (
    <section id="practice" className="section section--alt practice">
      <div className="container">
        <div className="section__head reveal">
          <span className="section__kicker">What I Do</span>
          <h2 className="section__title">Areas of Practice</h2>
          <p className="section__sub">
            Focused, client-centred legal services across litigation, family law, and beyond.
          </p>
        </div>

        <div className="practice__grid">
          {practiceAreas.map((area, i) => (
            <article
              className="card reveal"
              key={area.title}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="card__icon">
                <Icon name={area.icon} />
              </span>
              <h3 className="card__title">{area.title}</h3>
              <p className="card__text">{area.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
