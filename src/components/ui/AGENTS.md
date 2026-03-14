# Guia interno para componentes de UI

## Convenções obrigatórias

1. **Exportações nomeadas:** todo componente deve usar `export const` e nunca `default export`.
2. **Extensão de props nativas:** componentes que renderizam elementos HTML devem estender o tipo nativo correspondente (`ButtonHTMLAttributes<HTMLButtonElement>`, etc.) e aceitar `ref` via `forwardRef` quando fizer sentido.
3. **Tailwind Variants:** use `tailwind-variants` para declarar os estilos (`base`, `variant`, `size`, etc.). Evite `twMerge`/`cn` ao passar `className`: forneça `class` diretamente na chamada da variante (`componentVariants({ variant, class: className })`).
4. **Utilitários complementares:** o helper `cn` (em `src/lib/cn.ts`) continua disponível para cenários fora de `tailwind-variants`, mas não deve ser usado para mesclar classes de variantes.

## Processo de criação

1. Analise o elemento correspondente no Pencil para identificar cores, tipografia e espaçamentos.
2. Modele as variantes e tamanhos com `tailwind-variants`, utilizando classes documentadas em `src/app/globals.css` sempre que possível.
3. Documente qualquer nova classe utilitária no `globals.css` na seção apropriada e mantenha as cores alinhadas com o design do Pencil. **As cores devem ser registradas na diretiva `@theme` do Tailwind e consumidas via utilitários (`bg-accent-green`, `text-foreground`, etc.), nunca com `var(--minha-cor)` diretamente nos componentes.**
4. **Exemplos obrigatórios:** ao criar ou alterar um componente, atualize a página `src/app/components/page.tsx` adicionando exemplos de todas as variações suportadas. A página serve apenas como vitrine visual—não cite arquivos ou detalhes de implementação ali. Foque em manter o padrão alinhado ao design do Pencil, e concentre toda a documentação técnica aqui no AGENTS.

Qualquer nova regra ou padrão deve ser adicionada aqui para manter o processo alinhado entre agentes.
