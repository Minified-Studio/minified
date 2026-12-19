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
  { href: "/learn", label: "Learn" },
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
  { label: "YouTube", href: "https://www.youtube.com/@MinifiedTech" },
  { label: "X", href: "https://x.com/MinifiedT4ch" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/minified-io" },
  { label: "Facebook", href: "https://www.facebook.com/people/Minified/61596164853705/" },
  { label: "Reddit", href: null },
];
