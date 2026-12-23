# Writing lessons for Minified

Lessons live in `content/lessons/<domain>/<topic>.mdx`. The map is `content/curriculum.json` (order is the study path). Read `AGENTS.md` before touching Next.js code.

## The standard: visual, animated, friendly

Every lesson must teach by showing first and explaining second. These are rules, not suggestions.

1. **Open with an everyday picture.** The "In one minute" section starts from something a beginner already knows (a clock, a queue, a light switch), then names the idea. Plain words first, jargon second. Define each term the first time it appears, in a short sentence.
2. **Graphics for every main idea.** Each `**bold lead-in**` section gets at least one figure. Never leave more than two paragraphs of text in a row without one. Aim for 10 or more figures per lesson.
3. **At least one animation per lesson**, and at least one `<Stepper>` that walks through a process one step at a time. Prefer motion for anything that changes over time (a loop, a call, a path, a wave of carries). Animation is SVG (SMIL) wrapped in the `mn-anim` class so it stops for people who ask for reduced motion. No new animation libraries.
4. **Use a concrete example before the general rule**, with small real numbers (5 + 3, not a + b). Then show the rule.
5. **Friendly voice.** Short sentences. Talk to the reader ("you"). Say why something matters before how it works. No unexplained symbols: read maths aloud in words the first time.
6. **If no component fits, build one.** Add it under `components/learn/`, keep it plain SVG or server-renderable markup, register it in `mdx-components.tsx`, and document its props in a comment above it. If a Stepper frame needs it, add it to `components/learn/stepper.tsx`. Do not settle for a table when a picture would be clearer.
7. **Keep the template.** Sections in order: `## In one minute`, `## Why you should care`, `## How it works`, `## Common misconceptions`, `## Try it yourself`, `## Going further`, `## Check yourself` (a `<Quiz>` of 5 to 6 questions with the correct answer spread across positions).
8. **Be honest about sources.** Anything not from a source goes under a `(General background, not from our sources.)` note. Do not invent numbers: round, say "about", and label orders of magnitude.

## Depth and honesty

- **Explain, then show.** Each idea gets a few plain sentences saying what happens and why, and a worked example with small numbers, before any rule or table. A lesson that is mostly bullet points and tables is not finished.
- **No figure just for the count.** If removing a figure loses nothing, remove it and draw something that teaches. Prefer a picture that moves or steps through the idea.
- **Label general knowledge.** A section that rests on general knowledge says so where it appears, not only under Going further.
- **Look at the page.** Passing checks is not enough: view the rendered lesson before calling it done.

## Components available

`Flow`, `Layers`, `Cells`, `Stack`, `Compare`, `Timeline`, `Table`, `Steps`, `Bars`, `Callout`, `Stepper`, `Quiz`, `Term` (glossary link), hardware (`Cpu`, `Ram`, `Gpu`, `Ssd`, `Machine`, `NetworkPath`, `Terminal`), `Memory`, `Venn`, `Clock`, and the graph and probability pieces in `components/learn/graphs.tsx`. Read the comment above each in `components/learn/` for its props.

## MDX gotchas

- In plain prose, `{` and `}` are code. Write `\{` and `\}`, or put the text in backticks. Set notation is the usual trap.
- A bare `<` in prose starts a tag. Write "less than", or use backticks.
- Inside component props, braces and quotes are JavaScript. Use `"\\n"` for a newline shown in a cell.
- A component attribute written as `title="..."` is not JavaScript, so `\"` does not escape a quote there. Use single quotes inside, or put the text in `title={"..."}`.
- Run `npx tsc --noEmit` and `npx eslint components mdx-components.tsx`, then load the page in `next dev` and confirm it returns 200 and contains `Check yourself`. A broken MDX file returns 500.

## Check the code

Every code block in "Try it yourself" must be run before the lesson is finished, and the lesson must state the output the reader will see. Put scratch files in the scratchpad, not the repo.

## Status

New lessons are `drafting` in `curriculum.json`. Only a human moves a lesson to `reviewed` or `published`. Do not commit unless asked.
