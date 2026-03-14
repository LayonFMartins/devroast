import { cache } from "react";
import { codeToTokensBase } from "shiki";

type SupportedLanguage = Parameters<typeof codeToTokensBase>[1]["lang"];
type TokenLines = Awaited<ReturnType<typeof codeToTokensBase>>;

const tokenize = cache(async (code: string, lang: SupportedLanguage) => {
  return codeToTokensBase(code, {
    lang,
    theme: "vesper",
  });
});

function buildLineNumbers(total: number) {
  return Array.from({ length: total }, (_, index) => index + 1);
}

export interface CodeBlockProps {
  code: string;
  language?: SupportedLanguage;
  fileName?: string;
  meta?: string;
  showHeader?: boolean;
}

export async function CodeBlock({
  code,
  language = "javascript" as SupportedLanguage,
  fileName = "snippet",
  meta,
  showHeader = true,
}: CodeBlockProps) {
  const tokens = await tokenize(code, language);
  const lines = buildLineNumbers(tokens.length);
  const metaLabel = meta ?? `${language} · ${lines.length} linhas`;

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-input">
      {showHeader ? (
        <figcaption className="flex items-center gap-4 border-b border-border px-5 py-3 text-xs font-mono text-secondary">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-accent-red" />
            <span className="h-3 w-3 rounded-full bg-accent-amber" />
            <span className="h-3 w-3 rounded-full bg-accent-green" />
          </div>
          <div className="flex flex-1 items-center justify-between gap-3">
            <span className="font-semibold text-primary">{fileName}</span>
            <span className="uppercase tracking-[0.35em] text-tertiary">
              {metaLabel}
            </span>
          </div>
        </figcaption>
      ) : null}
      <div className="flex">
        <div className="border-r border-border bg-surface px-4 py-3 text-right text-xs font-mono text-tertiary">
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </div>
        <div className="flex-1 overflow-auto px-4 py-3">
          <CodeTokens lines={tokens} />
        </div>
      </div>
    </figure>
  );
}

interface CodeTokensProps {
  lines: TokenLines;
}

function CodeTokens({ lines }: CodeTokensProps) {
  return (
    <pre className="m-0 flex flex-col gap-1 overflow-x-auto font-mono text-[13px] text-primary">
      {lines.map((line, lineIndex) => {
        const lineKey = `${lineIndex}-${line.map((token) => token.content).join("|")}`;
        return (
          <code key={lineKey} className="w-full whitespace-pre text-left">
            {line.map((token, tokenIndex) => {
              const tokenKey = `${lineIndex}-${tokenIndex}-${token.content}`;
              return (
                <span
                  key={tokenKey}
                  style={{ color: token.color ?? "inherit" }}
                  className="whitespace-pre"
                >
                  {token.content}
                </span>
              );
            })}
          </code>
        );
      })}
    </pre>
  );
}
