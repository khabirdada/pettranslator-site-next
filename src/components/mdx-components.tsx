// MDX component map for next-mdx-remote/rsc. Passed to <MDXRemote
// components={mdxComponents} />. Includes element-level overrides
// (a → Next.js Link for internal hrefs) and named custom components
// (TryItCTA, Callout) used inside article MDX.

import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import { TryItCTA } from "@/components/blog/TryItCTA";
import { Callout } from "@/components/blog/Callout";

export const mdxComponents: MDXComponents = {
  a: ({ href, children, rel, ...props }) => {
    if (href && !href.startsWith("#") && /^(https?:|\/)/i.test(href)) {
      const tokens = new Set((rel ?? "").split(/\s+/).filter(Boolean));
      tokens.add("noopener");
      tokens.add("noreferrer");
      if (tokens.has("sponsored") || /^https?:\/\/(?:[\w-]+\.)*(?:amazon\.com|amzn\.to)\//i.test(href)) {
        tokens.add("sponsored");
        tokens.add("nofollow");
      }
      return <a {...props} href={href} target="_blank" rel={[...tokens].join(" ")}>{children}</a>;
    }
    const isInternal = href?.startsWith("/") || href?.startsWith("#");
    if (isInternal && href) {
      return (
        <Link href={href} rel={rel} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} rel={rel} {...props}>
        {children}
      </a>
    );
  },
  table: ({ children, className, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-7 w-full min-w-0">
      <span className="table-scroll-tip">Scroll sideways to compare columns →</span>
      <div className="w-full overflow-x-auto rounded-xl border border-rule" tabIndex={0}
        role="region" aria-label="Scrollable comparison table">
      <table
        className={`min-w-[36rem] w-full border-collapse text-left text-sm ${className ?? ""}`}
        {...props}
      >
        {children}
      </table>
      </div>
    </div>
  ),
  TryItCTA,
  Callout,
};
