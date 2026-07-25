---
name: testing
description: Mandatory quality checks and the Definition of Done (typecheck, lint, test:unit, generate). Use before finishing a task and when writing/running tests.
---

# Testing

## Purpose

This skill captures the minimal requirements for checks and change quality.

The goal is to help the agent finish tasks with a verifiable result, not just with written code.

## Mandatory commands

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run generate
```

Combined command:

```bash
npm run check
```

The `test:unit` command must run Vitest in non-watch mode.

Also provided:

```bash
npm run test:e2e
```

E2E may be deferred at the current stage until a full CI/CD is in place.

## What to test first

Mandatory coverage:

* demo components;
* components with non-trivial logic.

Pay particular attention to:

* validation;
* state switching;
* external API errors;
* data transformation;
* the behavior of route-level logic once it is no longer trivial.

## Working rules

* If a change alters behavior, update the specification before implementation.
* If the logic is non-trivial, do not leave it without a unit test.
* If a check was not run, this must be explicitly reported to the user.
* If some checks are not yet possible due to the state of the project, this must also be explicitly noted.

## Definition of Done

A change is considered complete if:

* the specifications are updated;
* the code is implemented;
* typecheck passes;
* lint passes;
* unit tests pass;
* the static build succeeds;
* the README is updated if needed.
