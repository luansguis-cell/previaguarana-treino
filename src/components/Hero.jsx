import { motion } from "motion/react";
import fruta from "../assets/products/guarana-fruta-galho.webp";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="hero">
      <motion.img
        src={fruta}
        alt="Fruto do guaraná, planta nativa da Amazônia"
        className="hero__bg-fruit hero__bg-fruit--left"
        initial={{ opacity: 0, x: -60, rotate: -10 }}
        animate={{ opacity: 0.9, x: 0, rotate: -8, y: [0, -16, 0] }}
        transition={{
          opacity: { duration: 1.2, ease: "easeOut" },
          x: { duration: 1.2, ease: "easeOut" },
          rotate: { duration: 1.2, ease: "easeOut" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
        }}
      />
      <motion.img
        src={fruta}
        alt=""
        aria-hidden="true"
        className="hero__bg-fruit hero__bg-fruit--right"
        initial={{ opacity: 0, x: 60, rotate: 12 }}
        animate={{ opacity: 0.7, x: 0, rotate: 14, y: [0, 18, 0] }}
        transition={{
          opacity: { duration: 1.2, ease: "easeOut", delay: 0.15 },
          x: { duration: 1.2, ease: "easeOut", delay: 0.15 },
          rotate: { duration: 1.2, ease: "easeOut", delay: 0.15 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.3 },
        }}
      />

      <motion.div
        className="hero__content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span className="eyebrow" variants={item}>
          Original do Brasil desde 1921
        </motion.span>

        <motion.h1 className="hero__title" variants={item}>
          Guaraná
          <br />
          Antarctica
        </motion.h1>

        <motion.p className="hero__lede" variants={item}>
          Nascido de um fruto da Amazônia com formato de olhinho atento, o
          guaraná virou o refrigerante mais brasileiro que existe. Desde
          1921, a Antarctica extrai o sabor genuíno da semente do guaraná
          para criar a bebida que embala churrasco, mesa de domingo e cada
          comemoração deste país.
        </motion.p>

        <motion.div className="hero__stats" variants={item}>
          <div className="hero__stat">
            <strong>1921</strong>
            <span>o ano de nascimento</span>
          </div>
          <div className="hero__stat">
            <strong>100%</strong>
            <span>sabor genuinamente brasileiro</span>
          </div>
          <div className="hero__stat">
            <strong>+100</strong>
            <span>anos matando a sede do Brasil</span>
          </div>
        </motion.div>

        <motion.div className="hero__scroll-hint" variants={item}>
          <span>role para conhecer a linha completa</span>
          <motion.div
            className="hero__scroll-dot"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
