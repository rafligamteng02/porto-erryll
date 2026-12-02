import { navLinks, profile, socials } from '../data/portfolio.js';
import Icon from './Icon.jsx';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-mark" aria-hidden="true" />
              {profile.nickname}
              <span className="footer__logo-dot">.</span>
            </a>
            <p className="footer__tagline">{profile.tagline}</p>
            <a href={profile.cvUrl} className="footer__cv" download>
              Unduh CV
              <Icon name="download" size={14} />
            </a>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <h3>Navigasi</h3>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h3>Kontak</h3>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                {profile.whatsappLabel}
              </a>
              <span className="footer__location">
                <Icon name="location" size={14} />
                {profile.location}
              </span>
            </div>

            <div className="footer__col">
              <h3>Sosial</h3>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.icon === 'mail' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {year} {profile.name}
          </span>
          <span>Dibangun dengan React + Vite</span>
        </div>
      </div>
    </footer>
  );
}
