/** The `// label` device used above headings. Labels are always lowercase. */
export function Label({ children }: { children: string }) {
  return <p className="font-mono text-sm font-bold lowercase text-lime">{`// ${children}`}</p>;
}
