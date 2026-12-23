import { Label } from "./label";

export function PageHeader({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mn-stagger py-16">
      <Label>{label}</Label>
      <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
      {children && <p className="mt-5 max-w-2xl text-lg text-slate">{children}</p>}
    </header>
  );
}
