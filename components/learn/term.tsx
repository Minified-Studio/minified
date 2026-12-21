import Link from "next/link";
import { getKeyword, isVisible, keywordHref } from "@/lib/keywords";

/** A keyword inside a lesson: <Term k="lexer">lexing</Term>. Links to the keyword's page. A typo in k stops the build. */
export function Term({ k, children }: { k: string; children?: React.ReactNode }) {
  const keyword = getKeyword(k);
  if (!keyword) throw new Error(`<Term k="${k}"> is not a known keyword`);
  const text = children ?? keyword.term;
  if (!isVisible(keyword)) return <>{text}</>;
  return (
    <Link
      href={keywordHref(k)}
      title={keyword.short}
      className="text-paper underline decoration-ice decoration-dotted underline-offset-4 hover:text-ice"
    >
      {text}
    </Link>
  );
}
