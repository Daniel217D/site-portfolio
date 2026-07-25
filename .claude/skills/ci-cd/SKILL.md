---
name: ci-cd
description: Project conventions for Docker and GitHub Actions. Use when changing Dockerfile.dev, docker-compose, or .github/workflows.
---

# CI/CD

## Purpose

This skill describes the minimal rules for the project's Docker and CI/CD infrastructure.

The goal is not to overcomplicate the pipeline prematurely, but to keep the structure compatible with future automation from the start.

## Docker

At a minimum, the project must contain:

```text
Dockerfile.dev
docker-compose.yml
```

The Docker configuration must support:

* running the dev server;
* type checking;
* linting;
* unit tests;
* generating a static build.

## GitHub Actions

Expected structure:

```text
.github/
└── workflows/
    ├── check.yml
    └── deploy.yml
```

Rules:

* `check.yml` runs the basic project checks;
* `deploy.yml` is a placeholder template at the current stage;
* a real production deploy is not yet configured.

## Requirements for `check.yml`

The workflow should be oriented around running:

* `npm run typecheck`
* `npm run lint`
* `npm run test:unit`
* `npm run generate`

## Practical constraints

* Do not design CI around a mandatory production Node.js runtime.
* Do not add premature complexity to the deploy workflow before real infrastructure exists.
* If the set of required checks changes, first update the `specs/testing.md` specification and, if necessary, `specs/ci-cd.md`.

## When to use this skill

Use this skill when the task involves:

* Docker configuration for development;
* GitHub Actions;
* automating checks;
* preparing a placeholder deploy pipeline;
* aligning local commands with the CI process.
