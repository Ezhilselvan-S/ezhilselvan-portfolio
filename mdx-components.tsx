import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { ContributionLedger, LimitsNote, PullQuote, Sidenote } from "@/components/journal/notes";
import { MethodList, Section, Workstream } from "@/components/journal/case-parts";
import { FieldDiagram } from "@/components/content/field-diagram";

function MdxLink({ href = "", children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} rel="noopener" {...rest}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (external site)</span>
    </a>
  );
}

const components: MDXComponents = {
  a: MdxLink,
  Section,
  Workstream,
  MethodList,
  ContributionLedger,
  LimitsNote,
  Sidenote,
  PullQuote,
  FieldDiagram,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
