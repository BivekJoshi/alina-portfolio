import { motion } from 'motion/react'
import { practiceAreas } from '../data/profile'
import { Icon } from './Icons'
import { Reveal, StaggerGroup, TiltCard } from '../animations/motion'

export default function Practice() {
  return (
    <section id="practice" className="section section--alt practice">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__kicker">What I Do</span>
          <h2 className="section__title">Areas of Practice</h2>
          <p className="section__sub">
            Focused, client-centred legal services across litigation, family law, and beyond.
          </p>
        </Reveal>

        <StaggerGroup className="practice__grid" childDelay={0.1} amount={0.1}>
          {practiceAreas.map((area) => (
            <TiltCard className="card" key={area.title}>
              <motion.span
                className="card__icon"
                whileHover={{ rotate: -8, scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 350, damping: 12 }}
                style={{ z: 30 }}
              >
                <Icon name={area.icon} />
              </motion.span>
              <h3 className="card__title">{area.title}</h3>
              <p className="card__text">{area.description}</p>
            </TiltCard>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
