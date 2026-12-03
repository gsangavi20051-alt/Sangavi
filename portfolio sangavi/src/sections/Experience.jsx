import { Calendar } from 'lucide-react';
import Reveal from '../components/Reveal';
import { experienceData } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">05 / Industry &amp; Training</span>
            <h2 className="section-title">Professional Experience</h2>
            <p className="section-subtitle">
              Hands-on internships spanning AI &amp; automation software development, cybersecurity &amp; Linux networking, responsive web engineering, and Python programming.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {experienceData.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 75}>
              <article className="timeline-item">
                <span className="timeline-item__node" aria-hidden="true">
                  <span className="timeline-item__node-core" />
                </span>

                <div className="timeline-card">
                  <div className="timeline-card__top">
                    <div className="timeline-card__role-group">
                      <span className="timeline-card__index">INTERNSHIP {exp.index}</span>
                      <h3 className="timeline-card__role">{exp.role}</h3>
                      <p className="timeline-card__company">{exp.company}</p>
                    </div>

                    <span className="timeline-card__period">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                  </div>

                  <p className="timeline-card__desc">{exp.description}</p>

                  <ul className="timeline-card__focus" aria-label="Experience Focus Areas">
                    {exp.focus.map((item) => (
                      <li key={item} className="timeline-chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
