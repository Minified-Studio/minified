# minified

Website for Minified. *Tech, minus the whitespace.*

```bash
npm install
npm run dev
```

## Structure

| Path | Contents |
| --- | --- |
| `app/` | Routes: home, series, community, about, 404, error, sitemap, robots |
| `components/brand/` | Brace Buddy mascot and logo |
| `components/layout/` | Header, navigation, footer |
| `components/ui/` | Shared page pieces, series card, the Squeeze |
| `lib/` | Site settings, social links, series and episode data |

## Publishing an episode

Add an entry to `published` in `lib/episodes.ts` (the comment there has an example), then
deploy. It appears on the homepage, its series page and the sitemap. The build fails on a
duplicate slug, a title over 60 characters or an episode without sources.

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the production URL (used for metadata, sitemap and robots).
- Add social profile URLs in `lib/site.ts`; the footer shows only those with a URL.

## Brand

The source of truth is `Minified_Brand_Identity_and_Content_Playbook.pdf`. Color and font
tokens live in `app/globals.css`. Keep lime for highlights, and use no gradients, glows or
warm colors.
