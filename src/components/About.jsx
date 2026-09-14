import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { PROFILE } from '../data.js';
import photo from '../assets/ammar.jpg';

const EASE = [0.16, 1, 0.3, 1];

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-20px' },
  transition: { duration: 0.75, delay, ease: EASE },
});

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v); },
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span className="stat__n">
      <span ref={ref}>0</span>
      {suffix && <em>{suffix}</em>}
    </span>
  );
}

export default function About() {
  const photoRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section className="about dotgrid" id="about">
      <div className="wrap">
        <SectionHead
          eyebrow="About Me"
          wm="AIML"
          title={['WHO <span class="hollow">I AM</span>', '<span class="fill-lime">NOW</span>']}
        />

        <div className="about__grid">
          {/* Bio text block */}
          <div className="about__bio">
            <motion.p className="about__body" style={{ marginBottom: '1.2rem', fontSize: '1rem', lineHeight: 1.85, color: 'var(--ink2)', fontWeight: 500 }} {...up(0.1)}>
              {PROFILE.bio1}
            </motion.p>
            <motion.p style={{ marginBottom: '1.2rem', fontSize: '1rem', lineHeight: 1.85, color: 'var(--ink2)', fontWeight: 500 }} {...up(0.2)}>
              {PROFILE.bio2}
            </motion.p>
            <motion.p style={{ fontSize: '1rem', lineHeight: 1.85, color: 'var(--ink2)', fontWeight: 500 }} {...up(0.3)}>
              {PROFILE.bio3}
            </motion.p>
          </div>

          {/* Photo Card block */}
          <motion.div className="about__photo" {...up(0.2)} ref={photoRef}>
            <div className="photo">
              <div className="photo__tape" />
              <motion.div
                className="photo__card"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.85, ease: EASE }}
              >
                <motion.img
                  src={photo}
                  alt="Muhammad Ammar — AI/ML Engineer"
                  loading="eager"
                  style={{ y: yImg, scale: 1.12 }}
                />
                <div className="photo__label">
                  <div className="n">AMMAR</div>
                  <div className="s">Acharya Institute of Technology · AIML</div>
                </div>
              </motion.div>
              <motion.div
                className="photo__badge"
                initial={{ scale: 0, rotate: 30 }}
                whileInView={{ scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 13, delay: 0.4 }}
              >
                EST. 2004 ✦ BENGALURU
              </motion.div>
            </div>
          </motion.div>

          {/* Stats & Certifications block */}
          <div className="about__extra">
            <motion.div className="about__stats" {...up(0.3)}>
              {PROFILE.stats.map((s) => (
                <motion.div className="stat" key={s.l} whileHover={{ rotate: -1.5, scale: 1.02 }}>
                  <Counter to={s.n} suffix={s.suffix} />
                  <div className="stat__l">{s.l}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div className="about__certs" {...up(0.4)}>
              {PROFILE.certs.map((c) => (
                <motion.div className="cert" key={c} whileHover={{ x: 6 }}>
                  <span className="cert__ico">✓</span>
                  <span>{c}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
