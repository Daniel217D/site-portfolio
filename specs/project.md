# Project Specification

## Status

Draft v0.1

---

# Purpose

A static portfolio site for showcasing ML projects.

The site contains:

* a home page;
* a project catalog;
* individual project pages;
* presentations built on Reveal.js;
* interactive demos for interacting with ML models through an external API.

---

# Development Approach

The project uses Spec-Driven Development.

Before implementing functionality, the corresponding specification must be updated.

The code is an implementation of the specifications, not the source of requirements.

---

# Technology Stack

## Frontend

* Nuxt.js
* Vue 3
* TypeScript
* Reveal.js

## Code Quality

* ESLint
* Vitest
* Playwright

---

# Rendering

Project type:

```text
Static Site Generation (SSG)
```

Build:

```bash
npm run generate
```

Output:

```text
.output/public
```

Production does not use a Node.js runtime.

---

# Interface Language

User-facing site text must be in Russian.

Multi-language support is not planned at this stage.

Introducing i18n infrastructure must be avoided until a dedicated multi-language specification exists.

---

# Development

Primary development environment:

```text
Docker
```

By default, project development is done in Docker.

All basic development and verification workflows must be available through Docker:

* running the dev server;
* type checking;
* linting;
* unit tests;
* generating the static build.

Local development without Docker is an additional supported mode, but not the primary one.

---

# README

The project must contain a README.md.

The README must contain:

* a project description;
* environment requirements;
* local startup;
* startup via Docker;
* a list of commands;
* a description of environment variables;
* building the project;
* an overview of the project structure.

---

# Agent Support

The project is oriented toward development using AI agents.

A set of reusable instructions must be created:

```text
.claude/
└── skills/
    ├── project-structure.md
    ├── fsd-rules.md
    ├── nuxt-page.md
    ├── demo-component.md
    ├── reveal-presentation.md
    ├── testing.md
    ├── ci-cd.md
    └── git-workflow.md
```

Purpose:

* capturing architectural rules;
* standardizing implementation;
* reducing the number of manual instructions given to agents.

---

# Related Specifications

Detailed requirements are separated into individual documents:

* [architecture.md](./architecture.md)
* [routing.md](./routing.md)
* [projects.md](./projects.md)
* [demo-api.md](./demo-api.md)
* [testing.md](./testing.md)
* [ci-cd.md](./ci-cd.md)
* [git-workflow.md](./git-workflow.md)
