import { education } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section section--tint">
      <div className="container">
        <SectionHeader
          index="02"
          label="Education"
          title="Pendidikan"
          lead="Setiap tahap membentuk cara aku berpikir, bekerja, dan melihat peluang."
        />

        <div className="edu">
          {education.map((item, index) => (
            <Reveal as="article" className="edu__row" delay={index * 70} key={item.school}>
              <span className="edu__index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="edu__period">{item.period}</span>
              <div className="edu__body">
                <h3 className="edu__degree">{item.degree}</h3>
                <p className="edu__school">{item.school}</p>
                <p className="edu__desc">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
