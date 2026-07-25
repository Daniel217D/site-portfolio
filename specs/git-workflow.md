# Git Workflow Specification

## Status

Draft v0.1

---

# Purpose

This document describes the Git workflow rules for the project.

The goal is to make changes clear, verifiable, and convenient for working with AI agents.

---

# Core Rules

* Do not work directly in `main`.
* Each task is done in a separate branch.
* One PR should resolve one logical task.
* Project checks must pass before committing.
* Commits must be meaningful and small.
* An agent must not mix unrelated changes.

---

# Branches

Base branch of the project:

```text
main
```

Before creating a working branch, you must switch to an up-to-date `main`.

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

---

# Commits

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

---

# Commit Rules

A commit must be atomic.

A good commit:

* describes one change;
* contains no accidental edits;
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

---

# Spec-Driven Rule

If a change affects the project's behavior, architecture, routes, API, tests, or CI/CD, the corresponding specification is updated first.

Order of work:

1. Update the specification.
2. Implement the code.
3. Add or update tests.
4. Run the checks.
5. Make the commit.

---

# Pre-Commit Checks

Before committing, you must run:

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

---

# Pull Request

A PR must contain:

* a brief description of the task;
* a list of the main changes;
* a list of updated specifications;
* the results of the checks;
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

---

# Rules for AI Agents

An AI agent must:

* check the current branch before starting work;
* not work in `main` unless explicitly allowed;
* create a branch for the task;
* not rewrite unrelated files;
* not do mass formatting without a dedicated task;
* not commit secrets, `.env`, keys, or tokens;
* update specifications before implementation;
* write clear commit messages;
* show the user the final diff or a brief summary of the changes.

An AI agent must not:

* run `git push --force` without explicit permission;
* delete branches without permission;
* change Git history without permission;
* commit temporary files;
* commit `.env`;
* combine several independent tasks into a single commit.

---

# Working with Secrets

Files with secrets are not committed.

It is forbidden to commit:

```text
.env
.env.local
.env.*.local
```

For examples, use:

```text
.env.example
```

---

# Recommended Agent Workflow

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

---

# Definition of Done for Git

A task is done if:

* the changes are in a separate branch;
* the commits are atomic;
* the specifications are updated;
* the checks pass;
* there are no accidental files in the diff;
* there are no secrets;
* the PR can be understood without reviewing the entire conversation history.
