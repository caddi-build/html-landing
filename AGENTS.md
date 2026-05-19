# AGENTS.md

This project is on Caddi (caddi.build). When you (the AI agent) need to
deploy, manage env vars, create form endpoints, attach domains, or work
with feedback requests, use the `caddi` CLI rather than calling
Vercel/GitHub/Cloudflare APIs directly.

## Stack

Plain static HTML5 + CSS + a tiny vanilla `<script>`. **No build step.**
The whole site is `index.html`, `styles.css`, and `app.js`. Deploy
ships the directory as-is.

## Conventions

- Branches: `caddi/<feature>` for routine work; `caddi/req-<id>-<slug>`
  when implementing a Caddi request.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`,
  `refactor:`). Reference Caddi request ids in the commit body when
  applicable.
- **Do NOT add `Co-Authored-By:` trailers to commits.** The commit is
  from the user's git identity, period.
- **Do NOT add "I am an AI" disclaimers** in commits, PR descriptions,
  or code comments.
- After making changes: `git push`, open a PR, then stop. The user
  reviews and merges.

## Environments

- `prod` — live production. Branch: `main`.
- `staging` — review. Branch: `staging`.
- `dev` — sandbox. Branch: `dev`.

Promote with `caddi promote <from> <to>`, not by merging branches manually.

## Common commands

- `caddi deploy [--env staging]` — push and deploy
- `caddi env list/set/unset [--env <name>]` — env vars (no build-time env
  vars in this template; runtime config only)
- `caddi domains add example.com [--env production]` — attach a domain
- `caddi logs [--env staging] [--tail]` — see deploy logs
- `caddi requests list/show/implement/reply/close` — feedback requests
- `caddi --help` — full reference

## Form endpoints

The contact form posts directly to `https://caddi.build/api/f/contact`
(see `caddi.json > forms`). To create a new endpoint:
`caddi form create <slug>` — then update the `<form action>` in
`index.html`.

## Pinpoints (feedback widget)

This project's pinpoints settings are in `caddi.json > pinpoints`. The
embed script tag is in `<head>` of `index.html`, commented out — uncomment
it for staging/dev. **There are no build-time env vars at this layer**, so
the Pinpoints project + workspace ids must be hardcoded into the script
attributes before deploy. (Or move to a build-step template if you want
env-driven config.)
