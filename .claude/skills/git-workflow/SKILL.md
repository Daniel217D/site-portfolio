---
name: git-workflow
description: Project rules for branches, commits, and PRs. Use when creating branches, committing, or opening a pull request.
---

# Git Workflow

## Purpose

This document describes the Git workflow rules for the project.

The goal is to make changes clear, reviewable, and convenient to work with alongside AI agents.

## Core rules

* Do not work directly on `main`.
* Each task is done on a separate branch.
* One PR should solve one logical task.
* Project checks must pass before committing.
* Commits should be meaningful and small.
* The agent must not mix unrelated changes.

## Branches

The project's base branch:

```text
main
```

Before creating a working branch, switch to an up-to-date `main`.

Working branches are created from `main`, unless the user explicitly specifies a different base branch.

Branch format:

```text
<type>/<short-description>
```

Examples:

```text
feature/project-pages
feature/reveal-integration
feature/demo-sentiment-form
fix/project-routing
chore/docker-dev-env
docs/update-specs
test/demo-components
```

Allowed types:

```text
feature  new functionality
fix      bug fix
docs     documentation or specifications
test     tests
chore    infrastructure, dependencies, settings
refactor structural change without behavior change
```

## Commits

Commit format:

```text
<type>: <short summary>
```

Examples:

```text
docs: add initial project specification
feature: add project pages routing
feature: add reveal presentation widget
fix: handle missing project page
test: add demo form unit tests
chore: add docker development setup
```

## Commit rules

A commit must be atomic.

A good commit:

* describes one change;
* contains no incidental edits;
* does not mix code, formatting, and documentation without reason;
* can be explained in a single phrase.

Bad commits:

```text
update
fix stuff
wip
changes
final
```

## Spec-Driven rule

If a change affects project behavior, architecture, routes, API, tests, or CI/CD, the corresponding specification is updated first.

Order of work:

1. Update the specification.
2. Implement the code.
3. Add or update tests.
4. Run the checks.
5. Make the commit.

## Checks before committing

Before committing, run:

```bash
npm run typecheck
npm run lint
npm run test:unit
npm run generate
```

You can use the combined command:

```bash
npm run check
```

## Pull Request

A PR must contain:

* a short description of the task;
* a list of the main changes;
* a list of updated specifications;
* the result of the checks;
* known limitations, if any.

Template:

```md
## Summary

-

## Specs updated

-

## Checks

- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run test:unit
- [ ] npm run generate

## Notes

-
```

## Rules for AI agents

An AI agent must:

* check the current branch before starting work;
* not work on `main` unless explicitly allowed;
* create a branch for the task;
* not rewrite unrelated files;
* not do mass formatting without a dedicated task;
* not commit secrets, `.env`, keys, or tokens;
* update specifications before implementation;
* write clear commit messages;
* show the user the final diff or a short summary of the changes.

An AI agent must not:

* run `git push --force` without explicit permission;
* delete branches without permission;
* rewrite Git history without permission;
* commit temporary files;
* commit `.env`;
* combine several independent tasks into one commit.

## Working with secrets

Files with secrets are not committed.

It is forbidden to commit:

```text
.env
.env.local
.env.*.local
```

An example file is used instead:

```text
.env.example
```

## Recommended agent workflow

```bash
git status
git checkout main
git checkout -b feature/task-name

# update specs
# implement changes
# add tests

npm run check

git status
git diff
git add <files>
git commit -m "feature: short description"
```

## Definition of Done for Git

A task is done if:

* the changes are on a separate branch;
* the commits are atomic;
* the specifications are updated;
* the checks pass;
* there are no stray files in the diff;
* there are no secrets;
* the PR can be understood without reading the whole conversation history.
