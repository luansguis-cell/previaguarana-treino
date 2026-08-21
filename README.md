# Guaraná Antarctica — Landing Page

Landing page em React + Vite com animações feitas com a biblioteca [Motion](https://motion.dev) (`motion/react`), inspirada na proposta original de scrollytelling da Fini, adaptada para a linha de produtos Guaraná Antarctica.

## O que tem na página

- **Hero** — apresentação rápida da marca (desde 1921) antes de entrar nos produtos.
- **Vitrine de produtos** — seção fixada (`position: sticky`) onde cada produto entra, fica em destaque com nome grande (fonte `Baloo 2`) e informações ao lado, e sai de cena conforme o scroll avança. Entre uma transição e outra cai uma "chuva" de frutos de guaraná animada com Motion.
- **Página institucional** — depois de passar por todos os produtos, uma seção institucional conta a história da marca e mostra a linha completa em grade, com revelações conforme o scroll desce, até o rodapé.

## Produtos exibidos

- Guaraná Antarctica — Lata 350ml
- Guaraná Antarctica — Fardo 12 latas
- Guaraná Antarctica Zero — Lata 350ml
- Guaraná Antarctica Zero — Garrafa 1L
- Guaraná Antarctica — Garrafa 2L
- Guaraná Antarctica — Garrafa 3L

## Rodando localmente

```bash
npm install
npm run dev
```

```bash
npm run build   # build de produção
npm run preview # servir o build
npm run lint    # oxlint
```

> Projeto de treino/prévia — não é um site oficial da marca. Imagens meramente ilustrativas.
