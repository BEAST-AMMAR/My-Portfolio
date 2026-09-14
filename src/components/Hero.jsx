import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import ThreeHero from './ThreeHero.jsx';
import Magnetic from './Magnetic.jsx';
import { PROFILE } from '../data.js';

const EASE = [0.16, 1, 0.3, 1];

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % PROFILE.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="hero__rotator">
      <span className="lbl">CURRENTLY —</span>
      <span className="slot">
        <AnimatePresence mode="wait">
          <motion.span
            key={PROFILE.roles[i]}
            initial={{ y: '120%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-120%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {PROFILE.roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // parallax layers
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const ySub = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const yScrollCue = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const v = (delay) => ({
    initial: { y: '110%' },
    animate: ready ? { y: 0 } : { y: '110%' },
    transition: { duration: 0.9, delay, ease: EASE },
  });
  const f = (delay) => ({
    initial: { opacity: 0, y: 26 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section className="hero dotgrid" id="top" ref={ref}>
      <div className="wrap hero__grid">
        <motion.div className="hero__left" style={{ opacity }}>
          <motion.div className="hero__eyebrow-row" {...f(0.15)}>
            <span className="chip">◈ Bengaluru, IN</span>
            <span className="chip">B.E. AI &amp; ML — Acharya Institute of Technology</span>
          </motion.div>

          <motion.h1 className="hero__title" style={{ y: yTitle }}>
            <span className="line"><motion.span className="word" {...v(0.3)}>{PROFILE.first}</motion.span></span>
            <span className="line">
              <motion.span className="word hollow" {...v(0.42)}>{PROFILE.last}</motion.span>
              <motion.span
                className="marker"
                initial={{ scale: 0, rotate: -30 }}
                animate={ready ? { scale: 1, rotate: 0 } : {}}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 1.15 }}
                style={{ display: 'inline-block', marginLeft: '.12em' }}
              >
                <span style={{ fontFamily: 'var(--font-d)', fontSize: '.32em', verticalAlign: 'super' }}>✳</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.div {...f(0.75)}><Rotator /></motion.div>

          <motion.p className="hero__sub" style={{ y: ySub }} {...f(0.85)}>
            <strong>{PROFILE.role} — {PROFILE.tagline}.</strong> I don't collect tutorials,
            I ship systems. Nine domains, nine repos, zero excuses — currently seeking
            AI/ML · GenAI · NLP internships for 2026.
          </motion.p>

          <motion.div className="hero__ctas" {...f(1.0)}>
            <Magnetic><a className="btn btn--lime" href="#projects" data-cursor="GO ↓">View Work ↓</a></Magnetic>
            <Magnetic><a className="btn btn--ghost" href="#contact" data-cursor="SAY HI">Get in Touch →</a></Magnetic>
            <Magnetic><a className="btn btn--ink" href={PROFILE.github} target="_blank" rel="noreferrer" data-cursor="CODE">GitHub ↗</a></Magnetic>
          </motion.div>

          <motion.div className="hero__meta" {...f(1.15)}>
            {PROFILE.certs.slice(0, 2).map((c) => <span key={c} className="chip">🏅 {c}</span>)}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__right"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          data-cursor="AIML"
        >
          <div className="hero__field" aria-hidden="true" />
          <motion.span className="sticker sticker--1" animate={{ rotate: [6, -4, 6] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>9 DOMAINS</motion.span>
          <motion.span className="sticker sticker--2" animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>9 END-TO-END SYSTEMS</motion.span>
          <motion.span className="sticker sticker--3" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>SHIP &gt; TUTORIALS</motion.span>
          <ThreeHero progress={scrollYProgress} />
        </motion.div>
      </div>

      <motion.div className="hero__scroll" style={{ y: yScrollCue, opacity }}>
        <span className="wire" /> SCROLL
      </motion.div>
    </section>
  );
}
