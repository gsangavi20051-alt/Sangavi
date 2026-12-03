import { Award, Trophy } from 'lucide-react';
import Reveal from '../components/Reveal';
import { achievementsData } from '../data/portfolioData';
import './Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">06 / Honors &amp; Distinctions</span>
            <h2 className="section-title">Achievements &amp; Recognition</h2>
            <p className="section-subtitle">
              National conference research honors and competitive hackathon recognition.
            </p>
          </div>
        </Reveal>

        <div className="achievements__grid">
          {achievementsData.map((item, idx) => {
            const Icon = idx === 0 ? Award : Trophy;
            return (
              <Reveal key={item.id} delay={idx * 90}>
                <article className="achievement-card">
                  <div className="achievement-card__glow" aria-hidden="true" />

                  <div className="achievement-card__top">
                    <div className="achievement-card__icon" aria-hidden="true">
                      <Icon size={23} />
                    </div>
                    <span className="achievement-card__badge">{item.highlightTag}</span>
                  </div>

                  <div>
                    <p className="achievement-card__index">{item.index}</p>
                    <h3 className="achievement-card__title">{item.title}</h3>
                  </div>

                  <div>
                    <p className="achievement-card__event">{item.event}</p>
                    <p className="achievement-card__institution">{item.institution}</p>
                  </div>

                  <p className="achievement-card__detail">{item.detail}</p>

                  {item.projectTag && (
                    <div className="achievement-card__project">{item.projectTag}</div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
