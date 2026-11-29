---
name: clone-website
description: Rebuild one or more websites as working Next.js pages matching their real content, assets, responsive layout, and interactions. Use for website cloning, replication, or reverse engineering, including Framer sites and animated pages. Invoke with `/clone-website <url1> [<url2> ...]`.
argument-hint: '<url1> [<url2> ...]'
---

# Clone a website (Qwen Code bridge)

This is a thin invocation bridge. The canonical workflow lives in this project at
`.agents/skills/clone-website/SKILL.md` — do not duplicate or improvise it here.

1. Locate the project root: the directory containing `AGENTS.md` and `.agents/`
   (the current working directory when the project is opened in Qwen Code).
2. Read `<project-root>/AGENTS.md` for project instructions, then read
   `<project-root>/.agents/skills/clone-website/SKILL.md` completely and follow it
   for the target URLs.
3. Resolve the canonical skill's reference links relative to
   `<project-root>/.agents/skills/clone-website/`, NOT relative to this bridge's
   directory: `references/inspection-guide.md` and `references/framer-and-motion.md`.
   Read them when the canonical skill directs you to.
4. Target URLs come from the skill arguments when invoked as
   `/clone-website <url1> [<url2> ...]`; otherwise take them from the user's
   request. If no URL is available, ask the user which website to clone before
   proceeding.
