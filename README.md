# Devroast

Web app Next.js para colar código, receber um "roast" (análise sarcástica) e ver um leaderboard dos piores trechos.

## O que dá pra fazer
- Colar um snippet e obter feedback automático, destacando problemas e pontos de melhoria.
- Ver métricas e status em cards e badges de severidade.
- Visualizar diffs e blocos de código com highlight (Shiki).
- Alternar modos (roast on/off) via toggle.
- Conferir o leaderboard com rank, score e linguagem dos piores códigos.

## Tecnologias principais
- Next.js (App Router)
- Tailwind CSS + tailwind-variants
- Shiki (highlight de código)
- Base UI Switch
- Biome para lint/format

## Como rodar local
```bash
npm install
npm run dev
```

## Qualidade
- Lint/format: `npm run lint` (Biome)
