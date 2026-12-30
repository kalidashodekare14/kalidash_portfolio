"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const LANGUAGE_LABELS: Record<string, string> = {
  bash: "Shell",
  css: "CSS",
  html: "HTML",
  http: "HTTP",
  js: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  md: "Markdown",
  mdx: "MDX",
  prisma: "Prisma",
  py: "Python",
  python: "Python",
  sh: "Shell",
  sql: "SQL",
  ts: "TypeScript",
  tsx: "TSX",
  typescript: "TypeScript",
  yaml: "YAML",
  yml: "YAML",
};

function getLanguage(children: ReactNode): string {
  const child = Children.toArray(children)[0];

  if (isValidElement<{ className?: string }>(child)) {
    const match = /(?:^|\s)language-([\w-]+)/.exec(child.props.className ?? "");
    if (match) return match[1];
  }

  return "";
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy copy path when clipboard access is blocked.
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function MdxCodeBlock({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const language = getLanguage(children);
  const label = language
    ? (LANGUAGE_LABELS[language.toLowerCase()] ?? language.toUpperCase())
    : "Code";

  const handleCopy = async () => {
    const text = preRef.current?.textContent?.replace(/\n$/, "") ?? "";
    if (!text) return;

    const succeeded = await copyTextToClipboard(text);
    if (!succeeded) return;

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="blog-code-block overflow-hidden rounded-xl border border-white/10 bg-[#0B101B] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#111827] px-4 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Code copied to clipboard" : "Copy code to clipboard"}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
        >
          {copied ? (
            <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        ref={preRef}
        tabIndex={0}
        className={cn(
          "blog-code-pre overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400/60 sm:p-5",
          className,
        )}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
