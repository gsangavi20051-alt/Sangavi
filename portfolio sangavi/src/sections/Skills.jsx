import { useState } from 'react';
import { BarChart3, BrainCircuit, Code2, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import { skillCategories } from '../data/portfolioData';
import './Skills.css';

const categoryIcons = {
  programming: Code2,
  'data-analytics': BarChart3,
  'ai-research': BrainCircuit,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">02 / Technical Stack</span>
            <h2 className="section-title">Core Skills &amp; Platforms</h2>
            <p className="section-subtitle">
              Foundations spanning programming, data analysis and mining, machine intelligence, and academic tooling.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`skills__filter-btn ${
                selectedCategory === 'all' ? 'skills__filter-btn--active' : ''
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All Areas
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`skills__filter-btn ${
                  selectedCategory === cat.id ? 'skills__filter-btn--active' : ''
                }`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="skills__grid">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 70}>
                <article className="skill-card">
                  <div className="skill-card__top">
                    <div className="skill-card__icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="skill-card__count">
                      {category.skills.length} capabilities
                    </span>
                  </div>

                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__desc">{category.description}</p>
                  </div>

                  <ul className="skill-card__tags" aria-label={category.title}>
                    {category.skills.map((skill) => (
                      <li key={skill} className="skill-chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
