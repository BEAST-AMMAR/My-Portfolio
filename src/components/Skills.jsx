import { motion } from 'framer-motion';
import SectionHead from './SectionHead.jsx';
import { SKILL_GROUPS } from '../data.js';

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: (i = 0) => ({ transition: { staggerChildren: 0.04, delayChildren: i * 0.1 } }),
};
const pillV = {
  hidden: { opacity: 0, y: 22, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 20 } },
};

export default function Skills() {
  return (
    <section className="skills dotgrid" id="skills">
      <div className="wrap skills__layout">
        <div className="skills__sticky">
          <SectionHead eyebrow="Skills" wm="STACK" title={['THE', <span className="fill-lime">TOOLKIT</span>]} />
          <motion.p
            className="skills__desc"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7, delay: .25, ease: EASE }}
          >
            Forged across 11 shipped builds — agentic AI, regulated enterprise systems,
            full-stack engineering, robotics, and quantum validation harnesses.
          </motion.p>
        </div>

        <div>
          {SKILL_GROUPS.map((g, gi) => (
            <motion.div
              className="skill-group"
              key={g.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: .7, delay: gi * .08, ease: EASE }}
            >
              <div className="skill-group__head">{g.title}</div>
              <motion.div className="pills" variants={container} custom={gi} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
                {g.big.map((s) => <motion.span key={s} className="pill pill--big" variants={pillV} whileHover={{ y: -4, rotate: -2 }}>{s}</motion.span>)}
                {g.small.map((s) => <motion.span key={s} className="pill" variants={pillV} whileHover={{ y: -4, rotate: 2 }}>{s}</motion.span>)}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
