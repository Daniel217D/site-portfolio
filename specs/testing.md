# Testing Specification

## Status

Draft v0.1

---

# Required Checks

Checks are run in Docker by default.

Recommended way to run the full set of checks:

```bash
docker compose run --rm app npm run check
```

The local commands below must remain available as an additional development mode.

## TypeScript

```bash
npm run typecheck
```

## Lint

```bash
npm run lint
```

## Unit Tests

```bash
npm run test:unit
```

Covered:

* demo components;
* components with non-trivial logic.

## Static Build

```bash
npm run generate
```

## E2E

```bash
npm run test:e2e
```

At this stage, the E2E implementation may be deferred until a full CI/CD is in place.

---

# Project Commands

Planned set of commands:

```json
{
  "dev": "nuxt dev",
  "generate": "nuxt generate",
  "preview": "nuxt preview",
  "typecheck": "nuxt typecheck",
  "lint": "eslint .",
  "test:unit": "vitest run",
  "test:e2e": "playwright test",
  "check": "npm run typecheck && npm run lint && npm run test:unit && npm run generate"
}
```

---

# Quality Criteria

A change is considered complete if:

* the specifications are updated;
* the code is implemented;
* type checks pass;
* linting passes;
* unit tests pass;
* the static build succeeds;
* the README is updated if necessary.
