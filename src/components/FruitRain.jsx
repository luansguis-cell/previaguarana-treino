import { motion } from "motion/react";
import { useMemo } from "react";
import GuaranaBerry from "./GuaranaBerry";

// A layer of guaraná berries that continuously falls; visibility is driven
// by the `opacity` motion value so it only reads as "rain" during the
// transition window between two products.
export default function FruitRain({ opacity, seed = 0, dense = false }) {
  const berries = useMemo(() => {
    const count = dense ? 22 : 16;
    return Array.from({ length: count }, (_, i) => {
      const r = mulberry32(seed * 97 + i * 13);
      return {
        left: r() * 100,
        size: 18 + r() * 22,
        duration: 2.6 + r() * 2.2,
        delay: r() * 3,
        rotate: r() > 0.5 ? 1 : -1,
        drift: (r() - 0.5) * 60,
      };
    });
  }, [seed, dense]);

  return (
    <motion.div className="fruit-rain" style={{ opacity }} aria-hidden="true">
      {berries.map((b, i) => (
        <motion.span
          key={i}
          className="fruit-rain__item"
          style={{ left: `${b.left}%` }}
          animate={{
            y: ["-8vh", "112vh"],
            x: [0, b.drift],
            rotate: [0, 360 * b.rotate],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <GuaranaBerry size={b.size} />
        </motion.span>
      ))}
    </motion.div>
  );
}

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
