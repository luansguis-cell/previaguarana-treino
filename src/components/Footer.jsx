import { motion } from "motion/react";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer__brand">Guaraná Antarctica</div>
      <p>
        Projeto de treinamento / prévia — não é um site oficial da marca.
        Imagens meramente ilustrativas.
      </p>
    </motion.footer>
  );
}
