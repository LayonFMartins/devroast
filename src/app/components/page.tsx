import {
  AnalysisCard,
  Button,
  CodeBlock,
  DiffLine,
  LeaderboardRow,
  ScoreRing,
  StatusBadge,
  Toggle,
} from "@/components/ui";

function SectionTitle({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-2 font-mono text-sm font-semibold text-primary">
      <span className="text-accent-green">{`//`}</span>
      <span>{label}</span>
    </p>
  );
}

const badgeExamples = [
  { tone: "critical", label: "critical" },
  { tone: "warning", label: "warning" },
  { tone: "good", label: "good" },
  { tone: "verdict", label: "needs_serious_help" },
] as const;

const diffExamples = [
  {
    id: "removed",
    variant: "removed" as const,
    code: "var total = 0;",
  },
  {
    id: "added",
    variant: "added" as const,
    code: "const total = items.reduce((sum, item) => sum + item.price, 0);",
  },
  {
    id: "context",
    variant: "context" as const,
    code: "for (let i = 0; i < items.length; i++) {",
  },
];

const leaderboardExamples = [
  {
    rank: 1,
    score: "2.1",
    scoreTone: "critical" as const,
    codeExcerpt:
      "function calculateTotal(items) { return items.reduce((sum, item) => sum + item.price, 0); }",
    language: "javascript",
    meta: "lang: javascript · 7 linhas",
  },
  {
    rank: 8,
    score: "7.4",
    scoreTone: "good" as const,
    codeExcerpt: "const roast = () => '🔥 all green';",
    language: "typescript",
    meta: "lang: typescript · 3 linhas",
  },
];

const codeSample = `function calculateTotal(items) {
  const total = items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  return total;
}`;

const buttonShowcase = [
  { label: "$ roast_my_code", variant: "primary" as const },
  { label: "$ share_roast", variant: "outline" as const },
  {
    label: "$ view_all >>",
    variant: "outline" as const,
    className: "text-tertiary",
  },
];

export default function ComponentsExamplePage() {
  return (
    <main className="min-h-svh bg-page px-6 py-12 text-primary">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16">
        <section className="space-y-6">
          <div>
            <p className="flex items-center gap-3 font-mono text-[32px] font-semibold text-primary">
              <span className="text-[32px] font-semibold text-accent-green">{`//`}</span>
              <span>component_library</span>
            </p>
          </div>
          <div className="space-y-4">
            <SectionTitle label="typography" />
            <div className="space-y-5">
              <h1 className="font-mono text-[36px] font-semibold text-primary">
                paste your code. get roasted.
              </h1>
              <SectionTitle label="detailed_analysis" />
              <p className="font-mono text-[14px] text-secondary">
                description text sample
              </p>
              <p className="font-mono text-xs text-tertiary">
                lang: javascript · 7 lines
              </p>
              <p className="font-mono text-[13px] text-[#ffc799]">
                function calculateTotal()
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="buttons" />
          <div className="flex flex-wrap gap-4">
            {buttonShowcase.map((button) => (
              <Button
                key={button.label}
                variant={button.variant}
                size="md"
                className={button.className}
              >
                {button.label}
              </Button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="toggle" />
          <div className="flex flex-wrap items-center gap-10">
            <Toggle defaultChecked label="roast mode" tone="accent" />
            <Toggle label="roast mode" description="standby" tone="neutral" />
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="badge_status" />
          <div className="flex flex-wrap gap-6">
            {badgeExamples.map((badge) => (
              <StatusBadge
                key={badge.label}
                tone={badge.tone}
                className="px-1 py-0"
              >
                {badge.label}
              </StatusBadge>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="diff_line" />
          <div className="space-y-2">
            {diffExamples.map((line, index) => (
              <DiffLine
                key={line.id}
                variant={line.variant}
                lineNumber={index + 1}
              >
                {line.code}
              </DiffLine>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="cards" />
          <div className="flex flex-wrap gap-6">
            <AnalysisCard
              badgeLabel="critical"
              tone="critical"
              title="using var instead of const/let"
              description="the var keyword is function-scoped rather than block-scoped, which can lead to unexpected behavior and bugs. modern javascript uses const for immutable bindings and let for mutable ones."
            />
            <AnalysisCard
              badgeLabel="warning"
              tone="warning"
              title="nested loops in render()"
              description="estimar complexidade e avaliar memoization antes de processar listas aninhadas durante o render ajuda a evitar gargalos visuais."
            />
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="table_row" />
          <div className="space-y-0">
            {leaderboardExamples.map((row) => (
              <LeaderboardRow key={row.rank} {...row} />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionTitle label="code_block" />
          <CodeBlock
            code={codeSample}
            language="javascript"
            fileName="calculate.js"
          />
        </section>

        <section className="space-y-4">
          <SectionTitle label="score_ring" />
          <ScoreRing score={3.5} max={5} label="avg" />
        </section>
      </div>
    </main>
  );
}
