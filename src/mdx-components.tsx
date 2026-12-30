import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { MdxCodeBlock } from "@/components/blog/MdxCodeBlock";

function MdxLink({
  href = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function MdxTable({
  children,
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="blog-table-wrap">
      <table {...props}>{children}</table>
    </div>
  );
}

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return {
    ...components,
    a: MdxLink,
    pre: MdxCodeBlock,
    table: MdxTable,
  };
}
