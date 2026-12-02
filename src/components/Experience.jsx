import { experience } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section--ink">
      <div className="container">
        <SectionHeader
          index="04"
          label="Experience"
          title="Pengalaman & Organisasi"
          lead="Ruang untuk bertumbuh, memimpin, bekerja dalam tim, dan belajar dari setiap proses."
        />

        <div className="exp">
          {experience.map((item, index) => (
            <Reveal as="article" className="exp__row" delay={index * 70} key={`${item.role}-${item.org}`}>
              <span className="exp__index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="exp__meta">
                <span className="exp__period">{item.period}</span>
                <span className="exp__org">{item.org}</span>
              </div>
              <div className="exp__body">
                <h3 className="exp__role">{item.role}</h3>
                <p className="exp__desc">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
