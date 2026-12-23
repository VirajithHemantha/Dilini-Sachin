import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './Butterflies.css';

type Point = [number, number];

/* Each flight is a loop of [x%, y%] points across the cover, kept mostly
   to the flowers and edges so the names stay readable. */
const flights: { size: number; wing: string; time: number; beat: number; path: Point[] }[] = [
  { size: 74, wing: 'jade', time: 26, beat: 1.25, path: [[14, 70], [24, 60], [11, 42], [24, 25], [50, 18], [32, 28], [9, 52]] },
  { size: 58, wing: 'leaf', time: 30, beat: 1.05, path: [[84, 30], [68, 21], [84, 44], [89, 60], [74, 72], [87, 55], [91, 38]] },
  { size: 50, wing: 'mint', time: 23, beat: .95, path: [[56, 84], [70, 75], [50, 71], [32, 78], [18, 86], [36, 90]] },
  { size: 42, wing: 'leaf', time: 27, beat: .85, path: [[34, 13], [54, 23], [74, 13], [86, 20], [64, 27], [44, 18]] },
  { size: 54, wing: 'jade', time: 32, beat: 1.1, path: [[90, 82], [78, 88], [84, 70], [60, 69], [36, 70], [58, 79], [80, 77]] },
];

/* Rounds the loop into one unbroken curve, so nothing stops or turns sharply */
const glide = (path: Point[]) => {
  const at = (i: number) => path[(i + path.length) % path.length];
  const steps = 10;
  const points: Point[] = [];
  path.forEach((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      points.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t
        + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t
        + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)) as Point);
    }
  });
  points.push(points[0]);
  const n = points.length - 1;
  // lean into the direction of travel
  const lean = points.map((_, i) => {
    const dx = points[(i + 1) % n][0] - points[(i - 1 + n) % n][0];
    return Math.max(-58, Math.min(58, dx * 13));
  });
  return { x: points.map(p => `${p[0].toFixed(2)}cqw`), y: points.map(p => `${p[1].toFixed(2)}cqh`), rotate: lean };
};

const routes = flights.map(f => glide(f.path));

export const Butterflies: React.FC = () => {
  const still = useReducedMotion();
  return (
    <div className="butterflies" aria-hidden="true">
      {flights.map(({ size, wing, time, beat }, i) => {
        const { x, y, rotate } = routes[i];
        const src = `/couple/wing-${wing}.webp`;
        return (
          <motion.div
            key={i}
            className="butterfly"
            style={{ width: size, marginLeft: -size / 2, marginTop: -size / 3 }}
            initial={{ x: x[0], y: y[0], rotate: rotate[0] }}
            animate={still ? undefined : { x, y, rotate }}
            transition={{ duration: time, repeat: Infinity, ease: 'linear' }}
          >
            <div className="butterfly-body" style={{ '--beat': `${beat}s`, '--wait': `${i * -.37}s` } as React.CSSProperties}>
              <img className="wing left" src={src} alt="" />
              <img className="wing right" src={src} alt="" />
              <svg viewBox="-344 -210 688 456">
                <path d="M-6-66Q-36-150-86-186M6-66Q36-150 86-186" fill="none" stroke="#2b4137" strokeWidth="6" strokeLinecap="round" />
                <circle cx="-87" cy="-187" r="7" fill="#2b4137" /><circle cx="87" cy="-187" r="7" fill="#2b4137" />
                <path d="M0-78C15-78 15-58 12-50C22-32 18 0 11 18C13 70 9 130 0 158C-9 130-13 70-11 18C-18 0-22-32-12-50C-15-58-15-78 0-78Z" fill="#2f493e" />
                <path d="M-3-44Q-8-18-3 10V120" fill="none" stroke="#7fa492" strokeWidth="5" strokeLinecap="round" opacity=".65" />
              </svg>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
