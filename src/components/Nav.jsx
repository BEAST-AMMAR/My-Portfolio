import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data.js';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav({ ready }) {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      let cur = '';
      document.querySelectorAll('section[id]').forEach((s) => {
        if (window.scrollY >= s.offsetTop - 320) cur = s.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className="nav"
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#top" className="nav__logo" data-cursor="TOP" onClick={closeMenu}>
          MA.
        </a>

        {/* Desktop Links */}
        <ul className="nav__links">
          {LINKS.map((l) => {
            const isActive = active === l.href.replace('#', '');
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="GO"
                  className={isActive ? 'is-active' : ''}
                >
                  {isActive && (
                    <motion.span
                      className="nav__pill-bg"
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="nav__link-txt">{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Availability Pill */}
        <div className="nav__avail">
          <span className="nav__dot" />
          Open to Internships · 2026
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className={`nav__burger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          <span className="nav__burger-line" />
          <span className="nav__burger-line" />
        </button>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.nav
              className="mobile-drawer"
              initial={{ y: -30, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
            >
              <div className="mobile-drawer__head">
                <span className="mobile-drawer__avail">
                  <span className="nav__dot" /> Open to Internships · 2026
                </span>
              </div>

              <ul className="mobile-drawer__links">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={closeMenu}
                      className={`mobile-drawer__link ${active === l.href.replace('#', '') ? 'is-active' : ''}`}
                    >
                      <span className="num">0{i + 1}</span>
                      <span className="txt">{l.label}</span>
                      <span className="arr">→</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-drawer__actions">
                <a
                  href="#contact"
                  className="btn btn--lime mobile-drawer__btn"
                  onClick={closeMenu}
                >
                  Get in Touch →
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--ink mobile-drawer__btn"
                  onClick={closeMenu}
                >
                  GitHub ↗
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
