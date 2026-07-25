# CLAUDE.md

Claude Code entry point for **site-portfolio** — a portfolio website built on Nuxt 3 (Vue, TypeScript), using Spec-Driven Development + Feature-Sliced Design.

## How to work

Before implementing: identify the task type → check the specifications in `specs/` (source of requirements) → apply the rules in `.claude/skills/` (source of applied rules). If the implementation diverges from a specification, the specification wins; when behavior changes, update the specification **before** the code.

The full agent entry point and the "task type → specs + skills" routing table live in [AGENTS.md](AGENTS.md).

## Skills (`.claude/skills/`)

Native Claude Code skills, discovered automatically:

- `project-structure` — placing files across FSD layers in `src/`
- `fsd-rules` — layer responsibilities, architectural decisions
- `nuxt-page` — creating pages (routes `/`, `/p`, `/p/:project_name`), FSD + SSG
- `demo-component` — interactive demos calling an external ML API
- `reveal-presentation` — embedding Reveal.js into project pages
- `testing` — mandatory checks and Definition of Done
- `ci-cd` — Docker and GitHub Actions
- `git-workflow` — branches, commits, PRs

## Specifications (`specs/`)

`_project.md`, `project.md` (context), `architecture.md`, `routing.md`, `projects.md`, `demo-api.md`, `testing.md`, `ci-cd.md`, `git-workflow.md`.

## Code structure

FSD inside `src/`: `app/ · pages/ · widgets/ · features/ · entities/ · shared/`.

## Commands

```bash
npm run dev        # dev server
npm run typecheck
npm run lint
npm run test:unit  # Vitest, non-watch
npm run generate   # static build (SSG)
npm run check      # all of the above
```

Definition of Done: specs updated · code implemented · typecheck/lint/unit pass · `generate` builds · README updated if needed.

## Running in Docker

```bash
docker compose up -d --build   # Nuxt dev at http://localhost:3000
```

## Constraints

- Target output is **SSG**: do not rely on a mandatory production Node.js runtime.
- **User-facing site text must be in Russian**; no i18n without a dedicated specification.
- `NUXT_PUBLIC_DEMO_API_*` is public configuration; do not commit real secrets to `.env`.
