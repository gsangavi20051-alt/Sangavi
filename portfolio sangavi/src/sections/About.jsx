import { Compass } from 'lucide-react';
import Reveal from '../components/Reveal';
import { aboutData } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">{aboutData.eyebrow}</span>
            <h2 className="section-title">{aboutData.heading}</h2>
          </div>
        </Reveal>

        <div className="about__grid">
          <Reveal delay={80}>
            <div className="about__prose">
              {aboutData.paragraphs.map((text, index) => (
                <p key={index} className="about__paragraph">
                  {text}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <aside className="about__panel" aria-label="Academic & Professional Profile Summary">
              <div className="about__panel-header">
                <span className="about__panel-title">Profile Snapshot</span>
                <Compass size={16} color="#38BDF8" aria-hidden="true" />
              </div>

              <dl className="about__list">
                {aboutData.highlights.map((item) => (
                  <div key={item.label} className="about__list-item">
                    <dt className="about__item-label">{item.label}</dt>
                    <dd className="about__item-value">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
