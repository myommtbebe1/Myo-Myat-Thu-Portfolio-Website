import React, { useMemo, useState } from 'react';
import { skills } from '../data/content';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'tech', label: 'Tech skill' },
  { id: 'graphic', label: 'Graphic skill' },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'all') return skills;
    return skills.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  const groupedSkills = useMemo(
    () =>
      FILTERS.filter((filter) => filter.id !== 'all').map((filter) => ({
        ...filter,
        items: skills.filter((skill) => skill.category === filter.id),
      })),
    []
  );

  const renderChips = (items) => (
    <div className="skills-chip-wrap">
      {items.map((skill, index) => (
        <span
          key={skill.name}
          className={`skills-chip reveal reveal-pop reveal-delay-${Math.min(index + 1, 6)}`}
        >
          {skill.name}
        </span>
      ))}
    </div>
  );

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

        <div className="skills-cloud reveal reveal-pop reveal-delay-2" key={activeFilter}>
          {activeFilter === 'all'
            ? groupedSkills.map((group) => (
                <div className="skills-category-block" key={group.id}>
                  <button
                    type="button"
                    className="skills-category-heading"
                    onClick={() => setActiveFilter(group.id)}
                  >
                    {group.label}
                  </button>
                  {renderChips(group.items)}
                </div>
              ))
            : renderChips(filteredSkills)}
        </div>
      </div>
    </section>
  );
}
