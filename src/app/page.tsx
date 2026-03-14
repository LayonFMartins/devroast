import Link from "next/link";
import { Button, CodeBlock, LeaderboardRow, Toggle } from "@/components/ui";

const codeSample = `function calculateTotal(items) {
  const total = items.reduce((sum, item) => {
    return sum + item.price;
  }, 0);

  if (total > 100) {
    console.log("discount applied");
    return total * 0.9;
  }

  return total;
}`;

const leaderboardEntries = [
  {
    rank: 1,
    score: "1.2",
    scoreTone: "critical" as const,
    codeExcerpt: 'eval(prompt("enter code")) // trust the user lol',
    language: "javascript",
    meta: "lang: javascript · 3 linhas",
  },
  {
    rank: 2,
    score: "1.8",
    scoreTone: "critical" as const,
    codeExcerpt:
      "if (x == true) { return true; } else if (x == false) { return false; }",
    language: "typescript",
    meta: "lang: typescript · 2 linhas",
  },
  {
    rank: 3,
    score: "2.1",
    scoreTone: "warning" as const,
    codeExcerpt: "SELECT * FROM users WHERE 1=1 -- TODO: add authentication",
    language: "sql",
    meta: "lang: sql · 2 linhas",
  },
];

export default function Home() {
  return (
    <main className="min-h-svh bg-page text-primary">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-6 py-16 md:py-20">
        <section className="flex w-full max-w-4xl flex-col items-center space-y-8 text-center">
          <div className="space-y-4">
            <p className="flex flex-wrap items-center justify-center gap-3 font-mono text-[32px] font-semibold text-primary">
              <span className="text-[32px] font-semibold text-accent-green">
                $
              </span>
              <span>paste your code. get roasted.</span>
            </p>
            <p className="max-w-3xl font-mono text-[14px] text-secondary">
              {
                "// drop your code below and we'll rate it — brutally honest or full roast mode"
              }
            </p>
          </div>

          <div className="w-full max-w-4xl">
            <CodeBlock
              code={codeSample}
              language="javascript"
              fileName="cart.js"
              meta="javascript · 16 linhas"
            />
          </div>

          <div className="flex w-full max-w-4xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-wrap items-center gap-4 text-secondary">
              <Toggle defaultChecked tone="accent" label="roast mode" />
              <span className="font-mono text-[13px] text-tertiary">
                {"// maximum sarcasm enabled"}
              </span>
            </div>
            <Button variant="primary" size="md">
              $ roast_my_code
            </Button>
          </div>

          <p className="text-center font-mono text-xs text-tertiary">
            2,847 codes roasted · avg score: 4.2/10
          </p>
        </section>

        <section className="w-full max-w-5xl space-y-8" id="leaderboard">
          <div className="flex w-full items-start justify-between gap-6">
            <div className="space-y-2">
              <p className="flex items-center gap-2 font-mono text-sm font-semibold text-primary">
                <span className="text-accent-green">{"//"}</span>
                <span>shame_leaderboard</span>
              </p>
              <p className="font-mono text-[13px] text-tertiary">
                {"// the worst code on the internet, ranked by shame"}
              </p>
            </div>
            <Link
              href="#leaderboard"
              className="inline-flex items-center justify-center gap-2 border border-border bg-transparent px-4 py-2 text-[13px] font-mono font-medium text-tertiary transition-colors hover:text-primary hover:border-primary hover:bg-outline-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-green disabled:pointer-events-none disabled:opacity-60"
            >
              {"$ view_all >>"}
            </Link>
          </div>

          <div className="space-y-0 overflow-hidden rounded-none border border-border">
            <div className="grid grid-cols-[40px_80px_minmax(0,1fr)_100px] items-center gap-6 border-b border-border bg-surface px-5 py-3">
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-tertiary">
                #
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-tertiary">
                score
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-tertiary">
                code
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.35em] text-tertiary">
                lang
              </span>
            </div>
            {leaderboardEntries.map((entry) => (
              <LeaderboardRow
                key={entry.rank}
                {...entry}
                className="px-5"
                density="default"
              />
            ))}
          </div>

          <p className="text-center font-mono text-xs text-tertiary">
            {"showing top 3 of 2,847 · "}
            <Link
              href="#leaderboard"
              className="font-mono text-xs text-tertiary transition-colors hover:text-accent-green hover:underline hover:underline-offset-4 hover:decoration-1 hover:decoration-accent-green focus-visible:text-accent-green"
            >
              {"view full leaderboard >>"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
