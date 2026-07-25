# AGENTS

This file defines the base entry point for an agent working on the project.

## General principle

Before implementing, the agent first identifies the task type, then checks the relevant specifications in `specs/` and the applied working instructions in `.claude/skills/`.

Specifications are the source of requirements.

Skills are the source of applied execution rules.

## Where to get requirements

For general project context:

* `specs/_project.md`
* `specs/project.md`

For architecture and structure:

* `specs/architecture.md`
* `.claude/skills/project-structure/SKILL.md`
* `.claude/skills/fsd-rules/SKILL.md`

For routes and pages:

* `specs/routing.md`
* `specs/projects.md`
* `.claude/skills/nuxt-page/SKILL.md`

For demo integrations:

* `specs/demo-api.md`
* `.claude/skills/demo-component/SKILL.md`

For presentations:

* `specs/architecture.md`
* `.claude/skills/reveal-presentation/SKILL.md`

For quality checks:

* `specs/testing.md`
* `.claude/skills/testing/SKILL.md`

For Docker and CI/CD:

* `specs/ci-cd.md`
* `.claude/skills/ci-cd/SKILL.md`

For working with Git:

* `specs/git-workflow.md`
* `.claude/skills/git-workflow/SKILL.md`

## Agent workflow

1. Determine which specifications apply to the task.
2. Determine which skills define the implementation rules.
3. When changing behavior, first update the relevant specification.
4. Then carry out implementation, tests, and Git actions according to the relevant skills.

## When a task spans multiple areas

The agent should use all relevant specifications and skills together, not limit itself to a single file.

If there is a discrepancy between the implementation and a specification, the specification takes priority.
