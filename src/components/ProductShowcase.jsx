import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { products } from "../data/products";
import FruitRain from "./FruitRain";

const ENTER = 0.16;
const EXIT = 0.16;

export default function ProductShowcase() {
  const containerRef = useRef(null);
  const total = products.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      className="showcase"
      ref={containerRef}
      style={{ height: `${total * 100}vh` }}
    >
      <div className="showcase__sticky">
        <FruitRain
          opacity={useBoundaryOpacity(scrollYProgress, total)}
          seed={99}
          dense
        />

        {products.map((product, i) => (
          <ProductPanel
            key={product.id}
            product={product}
            index={i}
            total={total}
            progress={scrollYProgress}
          />
        ))}

        <div className="showcase__progress">
          {products.map((p, i) => (
            <ProgressDot key={p.id} index={i} total={total} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function segment(index, total) {
  const start = index / total;
  const end = (index + 1) / total;
  const len = end - start;
  return {
    start,
    end,
    enterEnd: start + len * ENTER,
    holdEnd: end - len * EXIT,
  };
}

function ProductPanel({ product, index, total, progress }) {
  const { start, enterEnd, holdEnd, end } = segment(index, total);
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const opacity = useTransform(
    progress,
    isFirst
      ? [start, holdEnd, end]
      : isLast
      ? [start, enterEnd, end]
      : [start, enterEnd, holdEnd, end],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const x = useTransform(
    progress,
    isFirst
      ? [start, holdEnd, end]
      : isLast
      ? [start, enterEnd, end]
      : [start, enterEnd, holdEnd, end],
    isFirst ? [0, 0, -90] : isLast ? [90, 0, 0] : [90, 0, 0, -90]
  );

  const imgRotate = useTransform(progress, [start, end], [-6, 6]);
  const imgScale = useTransform(
    progress,
    [start, enterEnd, holdEnd, end],
    [0.82, 1, 1, 0.82]
  );

  return (
    <motion.div
      className="panel"
      style={{ opacity, background: product.bg }}
    >
      <motion.div className="panel__inner" style={{ x }}>
        <div className="panel__copy">
          <span className="panel__tag">{product.tag}</span>
          <h2 className="panel__name">{product.name}</h2>
          <p className="panel__desc">{product.description}</p>
          <ul className="panel__facts">
            {product.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <motion.div
          className="panel__image-wrap"
          style={{ rotate: imgRotate, scale: imgScale }}
        >
          <img src={product.image} alt={`${product.name} ${product.tag}`} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function ProgressDot({ index, total, progress }) {
  const { start, end } = segment(index, total);
  const scale = useTransform(
    progress,
    [start, (start + end) / 2, end],
    [0.6, 1, 0.6]
  );
  const opacity = useTransform(
    progress,
    [start, (start + end) / 2, end],
    [0.35, 1, 0.35]
  );
  return <motion.span className="showcase__dot" style={{ scale, opacity }} />;
}

// Rain appears in short pulses around every boundary between products.
function useBoundaryOpacity(progress, total) {
  const stops = [];
  const vals = [];
  stops.push(0);
  vals.push(0);
  for (let i = 1; i < total; i++) {
    const { start, end } = segment(i, total);
    const boundary = start;
    const before = boundary - (end - start) * ENTER * 1.1;
    const after = boundary + (end - start) * ENTER * 1.1;
    stops.push(Math.max(0, before), boundary, Math.min(1, after));
    vals.push(0, 1, 0);
  }
  stops.push(1);
  vals.push(0);
  return useTransform(progress, stops, vals);
}
