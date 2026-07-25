# Portfolio ML Showcase

## Status

Draft v0.1

---

# Purpose

This document is the top-level framework specification for the project.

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

# Routes

The detailed routing specification is separated into [routing.md](./routing.md).

---

# Projects

The detailed project model specification is separated into [projects.md](./projects.md).

---

# Project Pages

The detailed specification for organizing project pages is separated into [architecture.md](./architecture.md).

---

# Reveal.js

Reveal.js is used for presentations.

Presentations may contain:

* animations;
* step-by-step content reveal;
* interactive elements;
* charts;
* visualizations.

A presentation is part of a project page and is embedded as a separate component.

The method of integration with Nuxt is determined during implementation.

---

# Demo API

The detailed demo API specification is separated into [demo-api.md](./demo-api.md).

---

# Environment Configuration

The required public environment variables are fixed in [demo-api.md](./demo-api.md).

---

# Project Architecture

The detailed architecture specification is separated into [architecture.md](./architecture.md).

---

# Docker

Detailed Docker and CI/CD requirements are separated into [ci-cd.md](./ci-cd.md).

---

# CI/CD

Publishing will be performed through GitHub Actions.

At this stage, `deploy.yml` must remain a placeholder template with no real deployment.

---

# Code Verification

The detailed verification specification is separated into [testing.md](./testing.md).

---

# Project Commands

The planned set of commands is fixed in [testing.md](./testing.md).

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

# Specification Relationships

Planned structure:

```text
specs/
├── _project.md
├── project.md
├── architecture.md
├── routing.md
├── projects.md
├── demo-api.md
├── testing.md
├── ci-cd.md
└── git-workflow.md
```

---

# Definition of Done

The Definition of Done is detailed in [testing.md](./testing.md).

```
```
