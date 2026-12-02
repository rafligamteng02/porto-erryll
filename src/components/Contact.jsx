import { useState } from 'react';
import { contactFormEndpoint, profile, socials } from '../data/portfolio.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import './Contact.css';

const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const mailto = `mailto:${profile.email}`;
  const whatsapp = `https://wa.me/${profile.whatsapp}`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setError('Mohon lengkapi nama, email, dan pesan.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus('error');
      setError('Format email belum benar.');
      return;
    }

    if (contactFormEndpoint) {
      try {
        setStatus('sending');
        const response = await fetch(contactFormEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!response.ok) throw new Error('Request failed');
        setStatus('success');
        setForm(emptyForm);
      } catch {
        setStatus('error');
        setError('Gagal mengirim pesan. Coba lagi atau email langsung.');
      }
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Pesan dari ${form.name}`
    );
    const body = encodeURIComponent(
      `Nama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `${mailto}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          index="07"
          label="Contact"
          title="Mari terhubung"
          lead="Punya pertanyaan, ingin berkolaborasi, atau sekadar menyapa? Aku akan dengan senang hati membalas pesanmu."
        />

        <div className="contact__grid">
          <Reveal className="contact__info">
            <div className="contact__lines">
              <a href={mailto} className="contact__line">
                <span className="contact__line-label">Email</span>
                <span className="contact__line-value">
                  {profile.email}
                  <Icon name="arrow-up-right" size={14} />
                </span>
              </a>

              <a
                href={whatsapp}
                className="contact__line"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact__line-label">WhatsApp</span>
                <span className="contact__line-value">
                  {profile.whatsappLabel}
                  <Icon name="arrow-up-right" size={14} />
                </span>
              </a>

              <div className="contact__line">
                <span className="contact__line-label">Lokasi</span>
                <span className="contact__line-value">{profile.location}</span>
              </div>
            </div>

            <div className="contact__socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="contact__social"
                  target={social.icon === 'mail' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  <Icon name={social.icon} size={15} />
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={120}>
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__row">
                <div className="field">
                  <label htmlFor="cf-name">Nama</label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nama lengkap"
                    autoComplete="name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="cf-email">Email</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="cf-subject">
                  Subjek <span>(opsional)</span>
                </label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Tentang apa?"
                />
              </div>

              <div className="field">
                <label htmlFor="cf-message">Pesan</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tulis pesanmu di sini..."
                />
              </div>

              {status === 'error' && (
                <p
                  className="contact__status contact__status--error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              {status === 'success' && (
                <p
                  className="contact__status contact__status--success"
                  role="status"
                >
                  <Icon name="check" size={16} />
                  <span>
                    Terima kasih! Aplikasi email akan terbuka. Jika tidak, kirim
                    langsung ke {profile.email}.
                  </span>
                </p>
              )}

              <div className="contact__form-foot">
                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
                  <Icon name="send" size={16} />
                </button>
                <span className="contact__form-note">
                  Biasanya dibalas dalam 1–2 hari
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
