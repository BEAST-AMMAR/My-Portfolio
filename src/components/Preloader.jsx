import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.76, 0, 0.24, 1];

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const doneTimerRef = useRef(null);

  useEffect(() => {
    let v = 0;
    const iv = setInterval(() => {
      v += Math.floor(Math.random() * 9) + 4;
      if (v >= 100) {
        v = 100;
        clearInterval(iv);
        doneTimerRef.current = setTimeout(onDone, 450);
      }
      setCount(v);
    }, 55);
    return () => {
      clearInterval(iv);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    };
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.div
        className="preloader__top"
        exit={{ y: -60, opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span>PORTFOLIO © 2026</span>
        <span>BLR · 12.97°N 77.59°E</span>
      </motion.div>

      <div className="preloader__center">
        <div className="preloader__name">
          {['MUHAMMAD', 'AMMAR'].map((word, wi) => (
            <div className="preloader__word" key={word}>
              {word.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className={wi === 1 ? 'lime' : ''}
                  initial={{ y: '110%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  exit={{ y: '-110%' }}
                  transition={{ duration: 0.7, delay: 0.12 + (wi * word.length + i) * 0.035, ease: [0.16, 1, 0.3, 1] }}
                >
                  {ch}
                </motion.span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="preloader__bottom"
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="preloader__count">{count}%</div>
        <div className="preloader__hint">Compiling intelligence…<br />11 systems · zero excuses</div>
      </motion.div>

      <motion.div
        className="preloader__bar"
        animate={{ width: count + '%' }}
        transition={{ ease: 'easeOut', duration: 0.2 }}
      />
    </motion.div>
  );
}
