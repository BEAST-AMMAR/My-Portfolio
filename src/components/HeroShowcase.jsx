import { useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '../data.js';
import photo from '../assets/ammar.jpg';

const EASE = [0.16, 1, 0.3, 1];
const FEATURED = PROJECTS.slice(0, 5); // Ukasha, MeduVerse, DeviationIQ, VidhiChakshu, Fake News Engine

export default function HeroShowcase({ ready }) {
  // -1 = Portrait overview, 0..4 = Selected featured build
  const [selected, setSelected] = useState(-1);
  const frameRef = useRef(null);

  // Subtle physical tilt answering pointer movement
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 160, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 160, damping: 22 });

  const onMove = (e) => {
    if (!frameRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = frameRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const step = useCallback((dir) => {
    setSelected((cur) => {
      const next = cur + dir;
      if (next > FEATURED.length - 1) return -1;
      if (next < -1) return FEATURED.length - 1;
      return next;
    });
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      step(-1);
    }
  };

  const activeProject = selected >= 0 ? FEATURED[selected] : null;
  const accent = activeProject ? activeProject.accent : 'var(--lime)';

  return (
    <motion.div
      className="folio-wrap"
      initial={{ opacity: 0, y: 26 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: 0.42, ease: EASE }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onKeyDown={onKeyDown}
    >
      {/* Physical offset backing plates — fan subtly when switching builds */}
      <motion.div
        className="folio__plate folio__plate--ink"
        aria-hidden="true"
        animate={{ rotate: activeProject ? 3.2 : 2.1, x: activeProject ? 14 : 10, y: activeProject ? 14 : 10 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      />
      <motion.div
        className="folio__plate folio__plate--accent"
        aria-hidden="true"
        style={{ background: accent }}
        animate={{ rotate: activeProject ? -2.2 : -1.2, x: activeProject ? -8 : -5, y: activeProject ? 8 : 5 }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      />

      {/* Primary Monograph Card */}
      <motion.div
        ref={frameRef}
        className="folio"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      >
        {/* Dynamic Upper Visual Stage: Portrait OR Selected Build Preview */}
        <div className="folio__media">
          <AnimatePresence mode="wait">
            {!activeProject ? (
              <motion.div
                key="portrait"
                className="folio__portrait"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <img src={photo} alt="Muhammad Ammar — AI and ML Engineer" loading="eager" />
                <div className="folio__portrait-cap">
                  <div>
                    <div className="folio__name">Muhammad Ammar</div>
                    <div className="folio__meta">Acharya Institute of Technology, Bengaluru</div>
                  </div>
                  <span className="folio__year">’26</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeProject.num}
                className="folio__preview"
                style={{ '--spot': activeProject.accent }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <div className="folio__preview-top">
                  <span className="folio__preview-domain">{activeProject.badge}</span>
                  <button
                    type="button"
                    className="folio__back"
                    onClick={() => setSelected(-1)}
                    aria-label="Back to portrait"
                  >
                    Portrait
                  </button>
                </div>

                <h3 className="folio__preview-title">{activeProject.title}</h3>
                <p className="folio__preview-desc">{activeProject.desc}</p>

                <div className="folio__preview-foot">
                  <span className="folio__preview-stat">{activeProject.stat}</span>
                  <div className="folio__preview-actions">
                    {activeProject.liveLink && (
                      <a
                        href={activeProject.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="folio__cta folio__cta--quiet"
                        data-cursor="LIVE ↗"
                      >
                        Live site
                      </a>
                    )}
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="folio__cta"
                      data-cursor={activeProject.linkLabel.includes('Live') ? 'LIVE ↗' : 'CODE ↗'}
                    >
                      {activeProject.linkLabel.replace(' ↗', '')} ↗
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Interactive Featured Index */}
        <div className="folio__index" role="tablist" aria-label="Featured projects preview">
          <div className="folio__index-head">
            <span>Selected builds</span>
            <button
              type="button"
              className="folio__cycle"
              onClick={() => step(1)}
              aria-label="Show next featured item"
            >
              Next ↻
            </button>
          </div>
          <ul className="folio__list">
            {FEATURED.map((item, i) => {
              const isActive = i === selected;
              return (
                <li key={item.num}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`folio__row ${isActive ? 'is-active' : ''}`}
                    style={isActive ? { '--spot': item.accent } : undefined}
                    onClick={() => setSelected(isActive ? -1 : i)}
                    onMouseEnter={() => setSelected(i)}
                    data-cursor="PREVIEW"
                  >
                    <span className="folio__row-title">{item.title}</span>
                    <span className="folio__row-stat">{item.category}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}
