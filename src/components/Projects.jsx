import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { PROJECTS } from '../data.js';

function PCard({ p, i, syp }) {
  // ghost number drifts opposite to travel direction — parallax inside the card
  const gx = useTransform(syp, [0, 1], [120, -120]);
  return (
    <motion.article
      className="pcard"
      style={{ '--accent': p.accent, rotate: i % 2 ? 1.15 : -1.15 }}
      whileHover={{ y: -14, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } }}
      data-cursor="PROJECT"
    >
      <div className="pcard__wash" />
      <motion.span className="pcard__ghost" style={{ x: gx }} aria-hidden="true">{p.num}</motion.span>
      <div className="pcard__top">
        <span className="pcard__badge">{p.badge}</span>
        {p.category && <span className="pcard__cat">{p.category}</span>}
      </div>
      {p.award && <span className="pcard__award">{p.award}</span>}
      <h3 className="pcard__title">{p.title}</h3>
      <p className="pcard__desc">{p.desc}</p>
      <div className="pcard__tags">
        {p.tags.map((t) => <span key={t} className="pcard__tag">{t}</span>)}
      </div>
      <div className="pcard__foot">
        <span className="pcard__stat">▸ {p.stat}</span>
        <div className="pcard__links">
          {p.liveLink && (
            <a
              className="pcard__link pcard__link--ghost"
              href={p.liveLink}
              target="_blank"
              rel="noreferrer"
              data-cursor="LIVE ↗"
            >
              Live ↗
            </a>
          )}
          <a
            className="pcard__link"
            href={p.link}
            target="_blank"
            rel="noreferrer"
            data-cursor={p.linkLabel.includes('Live') ? 'LIVE ↗' : 'CODE ↗'}
          >
            {p.linkLabel}
          </a>
        </div>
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
    const ro = trackRef.current ? new ResizeObserver(measure) : null;
    if (ro && trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setIdx(Math.max(0, Math.min(PROJECTS.length - 1, Math.floor(v * PROJECTS.length))));
  });

  const jumpTo = useCallback((targetIndex) => {
    const el = sectionRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, targetIndex));
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio = PROJECTS.length > 1 ? clamped / (PROJECTS.length - 1) : 0;
    const top = el.offsetTop + ratio * totalScrollable;
    if (window.__lenis) {
      window.__lenis.scrollTo(top, { duration: 0.9 });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const onKeyDown = useCallback((e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      jumpTo(idx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      jumpTo(idx - 1);
    }
  }, [idx, jumpTo]);

  // taller page = smoother, cinematic travel across all 11 builds
  const height = `${PROJECTS.length * 64 + 140}vh`;

  return (
    <section
      className="projects"
      id="projects"
      ref={sectionRef}
      style={{ height }}
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      <div className="hscroll__sticky">
        <div className="hscroll__head">
          <SectionHead eyebrow="Selected Work" title={['THINGS I', <span className="fill-lime">SHIPPED</span>]} />
          <div className="hscroll__hint">
            SCROLL OR USE ARROWS —<br />{PROJECTS.length} LIVE &amp; GITHUB BUILDS →
          </div>
        </div>

        <motion.div className="hscroll__track" ref={trackRef} style={{ x }}>
          <div className="hscroll__intro">
            <div className="big">
              {PROJECTS.length} BUILDS.<br />
              <span className="hollow">0</span> HALF-<br />
              DONE.
            </div>
            <p>
              Synced directly with my GitHub — spanning GenAI, legal &amp; heritage OCR,
              FDA 21 CFR Part 11 LangGraph agents, quantum complexity instruments,
              robotics workcells, and live client sites.
            </p>
          </div>
          {PROJECTS.map((p, i) => (
            <PCard key={p.num} p={p} i={i} syp={scrollYProgress} />
          ))}
        </motion.div>

        <div className="hscroll__controls" aria-label="Project carousel controls">
          <button
            type="button"
            className="hscroll__navbtn"
            onClick={() => jumpTo(idx - 1)}
            disabled={idx === 0}
            aria-label="Previous project"
            data-cursor="PREV"
          >
            ←
          </button>
          <div className="hscroll__dots" role="tablist" aria-label="Jump to project">
            {PROJECTS.map((p, i) => (
              <button
                key={p.num}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={`Jump to ${p.title}`}
                className={`hscroll__dot ${i === idx ? 'is-active' : ''}`}
                style={i === idx ? { background: p.accent } : undefined}
                onClick={() => jumpTo(i)}
                data-cursor={p.num}
              />
            ))}
          </div>
          <button
            type="button"
            className="hscroll__navbtn"
            onClick={() => jumpTo(idx + 1)}
            disabled={idx === PROJECTS.length - 1}
            aria-label="Next project"
            data-cursor="NEXT"
          >
            →
          </button>
        </div>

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
