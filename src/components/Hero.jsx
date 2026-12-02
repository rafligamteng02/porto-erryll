import { marquee, profile, socials } from '../data/portfolio.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal as="p" className="hero__eyebrow" delay={60}>
            <span className="hero__eyebrow-index">Portfolio — 2026</span>
            <span className="hero__eyebrow-status">
              <span className="hero__status-dot" />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={120}>
            <span className="hero__title-line">Cherryll Fayola</span>
            <span className="hero__title-line hero__title-line--outline">
              Grizzel Setiawan
            </span>
          </Reveal>

          <Reveal className="hero__tagline" delay={220}>
            <p>{profile.tagline}</p>
          </Reveal>

          <Reveal className="hero__facts" delay={300}>
            <div className="hero__fact">
              <span className="hero__fact-label">Peran</span>
              <span className="hero__fact-value">{profile.role}</span>
            </div>
            <div className="hero__fact">
              <span className="hero__fact-label">Lokasi</span>
              <span className="hero__fact-value">{profile.location}</span>
            </div>
            <div className="hero__fact">
              <span className="hero__fact-label">Status</span>
              <span className="hero__fact-value">
                <span className="hero__status-dot" />
                Open to work
              </span>
            </div>
          </Reveal>

          <Reveal className="hero__actions" delay={380}>
            <a href={profile.cvUrl} className="btn btn--primary" download>
              Unduh CV
              <Icon name="download" size={16} />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Hubungi Aku
              <Icon name="arrow-up-right" size={16} />
            </a>
          </Reveal>

          <Reveal className="hero__socials" delay={460}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="hero__social"
                target={social.icon === 'mail' ? undefined : '_blank'}
                rel="noreferrer"
              >
                <Icon name={social.icon} size={15} />
                {social.label}
              </a>
            ))}
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={240}>
          <figure className="hero__figure">
            <div className="hero__frame">
              <img
                src={profile.portrait}
                alt={`Foto ${profile.name}`}
                loading="eager"
              />
            </div>
            <figcaption className="hero__caption">
              <span>FIG. 01</span>
              <span>Portrait — 2026</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {[0, 1].map((group) => (
            <div className="hero__ticker-group" key={group}>
              {marquee.map((word) => (
                <span className="hero__ticker-item" key={word}>
                  {word}
                  <span className="hero__ticker-sep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
