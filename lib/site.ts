export const site = {
  name: "Minified",
  tagline: "Tech, minus the whitespace.",
  description:
    "AI, software and security news, minified. Deadpan. 2 videos + 2 Shorts weekly.",
  mission: "Make technology understandable in less time, with fewer adjectives.",
  handle: "@MinifiedTech",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navigation = [
  { href: "/series", label: "Series" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
] as const;

/**
 * Order follows the playbook. Set `href` once the handle is claimed on that
 * platform; entries without one are not rendered.
 */
export const socials: { label: string; href: string | null }[] = [
  { label: "YouTube", href: null },
  { label: "X", href: null },
  { label: "LinkedIn", href: null },
  { label: "Facebook", href: null },
  { label: "Reddit", href: null },
];
