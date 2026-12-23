"use client";

import { useEffect, useRef, useState } from "react";
import { headingId } from "./heading-id";

/** The lesson template (CLAUDE.md) fixes these headings, so the list does not need to read the page. */
const sections = [
  "In one minute",
  "Why you should care",
  "How it works",
  "Common misconceptions",
  "Try it yourself",
  "Going further",
  "Check yourself",
];

/**
 * "On this page" list that lights the section being read. Next keeps earlier pages in the DOM, hidden,
 * so it looks for headings only inside its own [data-lesson] wrapper.
 */
export function Toc() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(headingId(sections[0]));

  useEffect(() => {
    const root = ref.current?.closest("[data-lesson]");
    if (!root) return;
    const headings = [...root.querySelectorAll<HTMLElement>("h2[id]")];
    const update = () => {
      const passed = headings.filter((h) => h.getBoundingClientRect().top < window.innerHeight * 0.35);
      setActive((passed.at(-1) ?? headings[0])?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav ref={ref} aria-label="On this page" className="sticky top-24 hidden self-start lg:block">
      <p className="font-mono text-xs text-slate">On this page</p>
      <ul className="mt-3 border-l border-graphite text-sm">
        {sections.map((s) => {
          const id = headingId(s);
          const on = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-3 transition-colors ${
                  on ? "border-lime text-lime" : "border-transparent text-slate hover:text-paper"
                }`}
              >
                {s}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
