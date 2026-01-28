import { useMemo, useState } from "react";

type Props = {
  title?: string;
  code: string;
  subtitle?: string;
};

export default function CodeBlock({ title, subtitle, code }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const trimmed = useMemo(() => code.trimEnd(), [code]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(trimmed + "\n");
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1200);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 1500);
    }
  }

  return (
    <div className="panel">
      {(title || subtitle) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--border) px-4 py-3">
          <div>
            {title ? <div className="font-extrabold">{title}</div> : null}
            {subtitle ? (
              <div className="mt-0.5 text-xs muted">{subtitle}</div>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onCopy}
            className="rounded-lg border border-(--border) bg-(--panel) px-3 py-1.5 text-xs font-semibold text-(--fg) hover:border-(--border-strong)"
          >
            {status === "copied"
              ? "Copied"
              : status === "error"
                ? "Copy failed"
                : "Copy"}
          </button>
        </div>
      )}

      <pre className="m-0 overflow-x-auto rounded-2xl bg-(--panel-2) p-4 text-sm text-(--fg)">
        <code>{trimmed}</code>
      </pre>
    </div>
  );
}
