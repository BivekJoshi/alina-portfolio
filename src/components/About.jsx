import { motion } from 'motion/react'
import { about, strengths, skills } from '../data/profile'
import { Reveal, StaggerGroup, StaggerItem } from '../animations/motion'
import { fadeLeft, fadeRight, fadeUp } from '../animations/variants'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal as="div" className="about__intro" variants={fadeLeft}>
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
            <StaggerGroup as="ul" className="chiplist" childDelay={0.06}>
              {skills.map((s) => (
                <StaggerItem as="li" key={s} className="chip" variants={fadeUp}>
                  {s}
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>

        <Reveal as="aside" className="about__aside" variants={fadeRight}>
          <h3>Professional Strengths</h3>
          <StaggerGroup as="ul" className="ticklist" childDelay={0.08}>
            {strengths.map((s) => (
              <StaggerItem as="li" key={s} variants={fadeUp}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <motion.path
                    d="m5 12 5 5L20 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </svg>
                {s}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>
    </section>
  )
}
