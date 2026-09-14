import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

export default function SectionHead({ eyebrow, title, wm }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yWm = useTransform(scrollYProgress, [0, 1], ['12%', '-18%']);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {wm && (
        <motion.span className="wm" style={{ y: yWm }} aria-hidden="true">{wm}</motion.span>
      )}
      <motion.span
        className="eyebrow"
        initial={{ opacity: 0, y: 18, rotate: -4 }}
        whileInView={{ opacity: 1, y: 0, rotate: -1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: .55, ease: EASE }}
      >
        {eyebrow}
      </motion.span>
      <h2 className="title">
        {title.map((line, i) => (
          <span key={i} style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: .8, delay: i * .09, ease: EASE }}
              dangerouslySetInnerHTML={{ __html: line }}
            />
          </span>
        ))}
      </h2>
    </div>
  );
}
