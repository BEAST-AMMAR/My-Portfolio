import { useRef } from 'react';
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame } from 'framer-motion';

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/* Velocity-reactive marquee — speeds up as you scroll, reverses direction
   when you scroll back up. The 2026 Awwwards staple. */
export default function Marquee({ items, flat }) {
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });

  useAnimationFrame((t, delta) => {
    const f = factor.get();
    const dir = f < -0.05 ? -1 : 1;              // scroll up → reverse
    const speed = 55 + Math.min(Math.abs(f) * 45, 240);
    const half = trackRef.current ? trackRef.current.scrollWidth / 2 : 0;
    if (!half) return;
    x.set(wrap(-half, 0, x.get() + dir * -speed * (delta / 1000)));
  });

  const row = [...items, ...items];
  return (
    <div className={flat ? 'marquee marquee--flat' : 'marquee'} aria-hidden="true">
      <motion.div className="marquee__track" ref={trackRef} style={{ x }}>
        {row.map((item, i) => (
          <span className="marquee__item" key={i}>{item}<i /></span>
        ))}
      </motion.div>
    </div>
  );
}
