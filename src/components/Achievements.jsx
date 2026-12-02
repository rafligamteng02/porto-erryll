import { achievements } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import './Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section section--tint">
      <div className="container">
        <SectionHeader
          index="05"
          label="Recognition"
          title="Prestasi & Sertifikasi"
          lead="Beberapa pencapaian dan sertifikat yang menandai proses belajar dan berkembang."
        />

        <div className="ach">
          {achievements.map((item, index) => (
            <Reveal as="article" className="ach__row" delay={index * 55} key={`${item.year}-${item.title}`}>
              <span className="ach__year">{item.year}</span>
              <div className="ach__body">
                <h3 className="ach__title">{item.title}</h3>
                <p className="ach__issuer">{item.issuer}</p>
              </div>
              <span
                className={`tag ach__tag ${
                  item.type === 'Award' ? 'is-award' : ''
                }`}
              >
                {item.type}
              </span>
              <span className="ach__arrow" aria-hidden="true">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
