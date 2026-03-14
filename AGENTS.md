# Devroast - Guia Rápido para Agentes

## Visão Geral
- App web Next.js para colar código, gerar análise/roast e exibir leaderboard.
- Stack: Next.js App Router, Tailwind + tailwind-variants, Base UI Switch, Shiki para highlight, Biome para lint/format.

## Padrões Globais
- Exports nomeados (`export const`), sem defaults em UI.
- Componentes de UI: usar `tailwind-variants`, `class` via variants; evite `cn` dentro dos variants.
- Respeitar tokens/cores do Tailwind do projeto (ver `globals.css` e tema), sem cores inline customizadas.
- Client components só quando há hooks/estado; caso contrário preferir server component.
- Props devem estender tipos nativos e aceitar `ref` via `forwardRef` quando renderizam elementos HTML.
- Escrever em português do Brasil para textos do produto.

## Fluxo de Trabalho
- Após criar/alterar componente de UI, adicionar exemplo na página de componentes (vitrine) e seguir estilo existente.
- Lint antes de entregar: `npm run lint` (Biome).
- Manter respostas e docs curtas e objetivas; evitar dependência de caminhos específicos.
