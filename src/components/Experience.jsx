import { motion } from 'motion/react'
import { experience, courses } from '../data/profile'
import { Reveal, StaggerGroup, StaggerItem } from '../animations/motion'
import { fadeUp, fadeRight } from '../animations/variants'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal className="section__head">
          <span className="section__kicker">Career</span>
          <h2 className="section__title">Professional Experience</h2>
          <p className="section__sub">
            A track record of representing clients and managing matters end to end.
          </p>
        </Reveal>

        <div className="timeline">
          {/* Gold line draws itself in as the timeline scrolls into view */}
          <motion.span
            className="timeline__line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
          />
          <StaggerGroup childDelay={0.18} amount={0.15}>
            {experience.map((job) => (
              <StaggerItem
                as="article"
                className={`timeline__item ${job.current ? 'is-current' : ''}`}
                key={job.role + job.org}
                variants={fadeRight}
              >
                <motion.div
                  className="timeline__dot"
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.15 }}
                />
                <motion.div
                  className="timeline__card"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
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
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <Reveal className="courses">
          <h3 className="courses__title">Training &amp; Professional Development</h3>
          <StaggerGroup className="courses__grid" childDelay={0.06} amount={0.3}>
            {courses.map((c) => (
              <StaggerItem as="span" className="courses__item" key={c} variants={fadeUp}>
                {c}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>
    </section>
  )
}
