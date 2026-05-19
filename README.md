# html-landing

A Caddi starter — plain static HTML5 + CSS + vanilla JS landing page.
No build step, no framework, no node_modules. Deploys as-is.

Inspired by [HTML5 Boilerplate](https://github.com/h5bp/html5-boilerplate)
but written from scratch for Caddi — minimal, modern, accessible.

## Get started

This template is meant to be scaffolded by Caddi:

```bash
caddi init --template=html-landing
```

That command:

- Clones this repo into a new GitHub repo on your connected org
- Creates `main`, `staging`, `dev` branches
- Wires up a Vercel project (static deploy — no build)
- Triggers a first deploy
- Reminds you to uncomment the Pinpoints script tag for non-prod envs

## Local dev

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Or use any other static server: `npx serve`, `caddy file-server`, etc.

## What's in the box

- **`index.html`** — semantic, accessible markup with hero, features,
  contact form, footer
- **`styles.css`** — minimal modern CSS (custom properties, system font
  stack, no resets needed)
- **`app.js`** — progressive-enhancement form submit; falls back to a
  normal HTTP POST if JS is off
- **Contact form** posts to `https://caddi.build/api/f/contact`
- **Pinpoints embed** included in `<head>` but commented out — uncomment
  manually for staging/dev (no env vars at this layer)
- **AGENTS.md** — your AI agent reads this and uses the `caddi` CLI

## Configure

| File         | Purpose                                               |
| ------------ | ----------------------------------------------------- |
| `caddi.json` | Workspace, env mapping, Pinpoints flags               |
| `AGENTS.md`  | The contract your AI follows when shipping this site  |
| `index.html` | All content + structure — edit copy and branding here |
| `styles.css` | Design tokens + page styles                           |
| `app.js`     | Progressive-enhancement form behavior                 |

## Deploy

```bash
caddi deploy                 # push current branch, deploy to its env
caddi domains add acme.com   # attach a custom domain
caddi promote staging prod   # promote a deploy through environments
```

See `caddi --help` for the full list.
