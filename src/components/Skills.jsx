import { skills } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Skills"
          title="Yang aku kuasai"
          lead="Kombinasi kemampuan akademik, kreativitas, dan komunikasi yang terus aku asah."
        />

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <Reveal
              key={skill.name}
              className="skill"
              delay={index * 60}
              style={{ '--level': `${skill.level}%` }}
            >
              <div className="skill__head">
                <span className="skill__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="skill__name">{skill.name}</h3>
                <span className="skill__level">{skill.level}%</span>
              </div>
              <div
                className="skill__track"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span className="skill__fill" />
              </div>
              <p className="skill__note">{skill.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
