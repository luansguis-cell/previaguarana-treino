import { motion } from "motion/react";
import { products } from "../data/products";
import frutaSolo from "../assets/products/guarana-fruta-solo.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const milestones = [
  { year: "1903", text: "A Antarctica nasce em São Paulo, uma das primeiras fábricas de bebidas do Brasil." },
  { year: "1921", text: "É lançado o Guaraná Antarctica, aproveitando o fruto símbolo da Amazônia." },
  { year: "Hoje", text: "Uma linha completa — do lançamento à versão Zero — presente em todas as mesas do Brasil." },
];

export default function Institutional() {
  return (
    <section className="institutional">
      <motion.div
        className="institutional__intro"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={stagger}
      >
        <motion.span className="eyebrow eyebrow--dark" variants={fadeUp}>
          Sobre a Guaraná Antarctica
        </motion.span>
        <motion.h2 className="institutional__title" variants={fadeUp}>
          Um fruto da Amazônia,
          <br />o sabor de um país inteiro.
        </motion.h2>
        <motion.p className="institutional__lede" variants={fadeUp}>
          O guaraná é um fruto nativo da floresta amazônica, conhecido por
          suas sementes escuras que lembram pequenos olhos atentos entre as
          folhas. Foi a partir desse fruto que a Antarctica criou, em 1921,
          o refrigerante que se tornaria parte da identidade brasileira —
          presente em cada churrasco, cada festa e cada tarde de domingo.
        </motion.p>
      </motion.div>

      <div className="institutional__story">
        <motion.div
          className="institutional__fruit-img"
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={frutaSolo} alt="Fruto do guaraná" />
        </motion.div>

        <motion.ol
          className="institutional__timeline"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          {milestones.map((m) => (
            <motion.li key={m.year} variants={fadeUp}>
              <span className="institutional__year">{m.year}</span>
              <span className="institutional__milestone">{m.text}</span>
            </motion.li>
          ))}
        </motion.ol>
      </div>

      <motion.div
        className="institutional__lineup"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
      >
        <motion.h3 variants={fadeUp}>Toda a linha Guaraná Antarctica</motion.h3>
        <motion.div className="institutional__grid" variants={stagger}>
          {products.map((p) => (
            <motion.figure
              key={p.id}
              className="institutional__card"
              variants={fadeUp}
              whileHover={{ y: -8 }}
            >
              <img src={p.image} alt={`${p.name} ${p.tag}`} />
              <figcaption>
                <strong>{p.name}</strong>
                <span>{p.tag}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="institutional__closing"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p>
          Mais de 100 anos depois, o gesto continua o mesmo: abrir uma
          Guaraná Antarctica gelada e sentir o sabor genuinamente
          brasileiro.
        </p>
      </motion.div>
    </section>
  );
}
