import React, { useMemo, useState } from 'react';
import { skills } from '../data/content';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tech', label: 'Tech skill' },
  { id: 'graphic', label: 'Graphic skill' },
];

function splitIntoColumns(items) {
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'all') return skills;
    return skills.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  const columns = useMemo(() => splitIntoColumns(filteredSkills), [filteredSkills]);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="text-center mb-4 fw-bold skills-section-title reveal reveal-pop">My Skills</h2>

        <div className="skills-filter-group reveal reveal-pop reveal-delay-1" role="tablist" aria-label="Filter skills">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`skills-filter-btn text-danger${activeFilter === filter.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="row px-3 skills-grid" key={activeFilter}>
          {columns.map((column, colIndex) => (
            <div className="col-md-6" key={colIndex}>
              {column.map((skill, skillIndex) => {
                const delayClass = `reveal-delay-${Math.min((colIndex * 3 + skillIndex) % 6 + 1, 6)}`;
                return (
                <div className="row justify-content-around" key={skill.name}>
                  <div className={`card border-danger mb-3 skills-card reveal reveal-pop ${delayClass}`}>
                    <div className="d-flex justify-content-start gap-4">
                      <div className="card-body">
                        <h5 className="text-start">{skill.name}</h5>
                        <div className="progress skills-progress">
                          <div
                            className="progress-bar bg-warning"
                            role="progressbar"
                            style={{ width: skill.width, color: 'black' }}
                            aria-valuenow={parseInt(skill.label, 10)}
                            aria-valuemin="0"
                            aria-valuemax="100"
                          >
                            {skill.label}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
