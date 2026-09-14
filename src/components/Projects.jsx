import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { PROJECTS } from '../data.js';

function PCard({ p, i, syp }) {
  // ghost number drifts opposite to travel direction — parallax inside the card
  const gx = useTransform(syp, [0, 1], [140, -140]);
  return (
    <motion.article
      className="pcard"
      style={{ '--accent': p.accent, rotate: i % 2 ? 1.3 : -1.3 }}
      whileHover={{ y: -12, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
      data-cursor="PROJECT"
    >
      <div className="pcard__wash" />
      <motion.span className="pcard__ghost" style={{ x: gx }} aria-hidden="true">{p.num}</motion.span>
      <div className="pcard__top">
        <span className="pcard__badge">{p.badge}</span>
      </div>
      {p.award && <span className="pcard__award">{p.award}</span>}
      <h3 className="pcard__title">{p.title}</h3>
      <p className="pcard__desc">{p.desc}</p>
      <div className="pcard__tags">
        {p.tags.map((t) => <span key={t} className="pcard__tag">{t}</span>)}
      </div>
      <div className="pcard__foot">
        <span className="pcard__stat">▸ {p.stat}</span>
        <a className="pcard__link" href={p.link} target="_blank" rel="noreferrer" data-cursor={p.linkLabel.includes('Live') ? 'LIVE ↗' : 'CODE ↗'}>
          {p.linkLabel}
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [range, setRange] = useState(0);
  const [idx, setIdx] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const x = useSpring(rawX, { stiffness: 100, damping: 28, restDelta: 0.001 });
  const barScale = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setRange(Math.max(0, track.scrollWidth - window.innerWidth));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setIdx(Math.min(PROJECTS.length - 1, Math.floor(v * PROJECTS.length)));
  });

  // taller page = slower, cinematic travel
  const height = `${PROJECTS.length * 72 + 140}vh`;

  return (
    <section className="projects" id="projects" ref={sectionRef} style={{ height }}>
      <div className="hscroll__sticky">
        <div className="hscroll__head">
          <SectionHead eyebrow="Selected Work" title={['THINGS I', '<span class="fill-lime">SHIPPED</span>']} />
          <div className="hscroll__hint">
            KEEP SCROLLING —<br />THE PAGE SLIDES →
          </div>
        </div>

        <motion.div className="hscroll__track" ref={trackRef} style={{ x }}>
          <div className="hscroll__intro">
            <div className="big">
              9 BUILDS.<br />
              <span className="hollow">0</span> HALF-<br />DONE.
            </div>
            <p>
              Every repo linked, most dockerized, all shipped end-to-end —
              from 24-hour hackathon pressure to freelance client work.
            </p>
          </div>
          {PROJECTS.map((p, i) => (
            <PCard key={p.num} p={p} i={i} syp={scrollYProgress} />
          ))}
        </motion.div>

        <div className="hscroll__count">
          {String(idx + 1).padStart(2, '0')}
          <span className="of">/ {String(PROJECTS.length).padStart(2, '0')}</span>
        </div>

        <div className="hscroll__bar">
          <motion.i style={{ scaleX: barScale }} />
        </div>
      </div>
    </section>
  );
}
