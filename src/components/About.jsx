import { profile } from '../data/portfolio.js';
import SectionHeader from './SectionHeader.jsx';
import Reveal from './Reveal.jsx';
import './About.css';

export default function About() {
  const facts = [
    { label: 'Nama Lengkap', value: profile.name },
    { label: 'Panggilan', value: profile.nickname },
    { label: 'Lokasi', value: profile.location },
    { label: 'Fokus', value: profile.role },
    { label: 'Status', value: profile.availability },
  ];

  return (
    <section id="about" className="section section--white">
      <div className="container">
        <SectionHeader
          index="01"
          label="About"
          title="Sedikit tentang Cherryll"
          lead="Mahasiswa yang percaya bahwa proses belajar, karya, dan cerita yang baik tumbuh dari rasa ingin tahu."
        />

        <div className="about__grid">
          <Reveal className="about__body">
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <blockquote className="about__quote">
              Hal-hal baik tumbuh dari proses yang sabar, dari keberanian
              mencoba, dan dari hati yang mau terus belajar.
            </blockquote>
          </Reveal>

          <Reveal className="about__aside" delay={120}>
            <ul className="about__facts">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <span className="about__fact-label">{fact.label}</span>
                  <span className="about__fact-value">{fact.value}</span>
                </li>
              ))}
            </ul>

            <div className="about__stats">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="about__stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
