import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import Magnetic from './Magnetic.jsx';
import { PROFILE } from '../data.js';

const EASE = [0.16, 1, 0.3, 1];

const LINKS = [
  { ico: '✉', label: PROFILE.email, href: 'mailto:' + PROFILE.email, cursor: 'MAIL' },
  { ico: '🎓', label: PROFILE.collegeEmail, href: 'mailto:' + PROFILE.collegeEmail, cursor: 'MAIL' },
  { ico: 'in', label: 'linkedin.com/in/ammar271103', href: PROFILE.linkedin, cursor: 'CONNECT' },
  { ico: '</>', label: 'github.com/BEAST-AMMAR', href: PROFILE.github, cursor: 'CODE' },
];

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: .7, delay, ease: EASE },
});

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus('sending');
    try {
      const res = await fetch(PROFILE.formspree, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) { setStatus('sent'); form.reset(); }
      else setStatus('error');
    } catch { setStatus('error'); }
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section className="contact dotgrid" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="Contact" wm="HELLO" title={['LET’S', '<span class="hollow">BUILD</span>', '<span class="fill-lime">TOGETHER</span>']} />
        <div className="contact__grid">
          <div>
            <motion.p className="contact__sub" {...up(0.15)}>
              Open to AI/ML, GenAI and NLP internships — remote or Bengaluru-based, 2026.
              Building something intelligent? I want to hear about it.
            </motion.p>
            <motion.div className="clinks" {...up(0.25)}>
              {LINKS.map((l) => (
                <motion.a key={l.label} className="clink" href={l.href} target="_blank" rel="noreferrer" whileHover={{ x: 6 }} data-cursor={l.cursor}>
                  <span className="clink__ico">{l.ico}</span>
                  <span>{l.label}</span>
                  <span className="clink__arr">↗</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.form className="form" onSubmit={send} {...up(0.3)}>
            <div className="form__group">
              <label className="form__label" htmlFor="name">Name</label>
              <input className="form__input" id="name" name="name" placeholder="Your name" required data-hover />
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="email">Email</label>
              <input className="form__input" id="email" name="email" type="email" placeholder="you@company.com" required data-hover />
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="subject">Subject</label>
              <input className="form__input" id="subject" name="subject" placeholder="Internship / Collab / Project" data-hover />
            </div>
            <div className="form__group">
              <label className="form__label" htmlFor="message">Message</label>
              <textarea className="form__textarea" id="message" name="message" placeholder="Tell me about your idea..." required data-hover />
            </div>
            <Magnetic strength={0.25}>
              <button className="btn btn--lime form__btn" type="submit" disabled={status === 'sending'} data-cursor="SEND">
                {status === 'sending' ? 'Sending...'
                  : status === 'sent' ? 'Sent ✓ — talk soon'
                  : status === 'error' ? 'Error — try again'
                  : 'Send Message →'}
              </button>
            </Magnetic>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
