import { site, socials } from "@/lib/site";

export function SiteFooter() {
  const links = socials.filter((social) => social.href);

  return (
    <footer className="mt-24 border-t border-graphite">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 font-mono text-sm text-slate">
        <p>
          {site.handle} {"//"} Stay minified. {"{ }"}
        </p>
        {links.length > 0 && (
          <ul className="flex flex-wrap gap-4">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ice hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
