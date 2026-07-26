---
name: demo-component
description: Rules for building interactive demo components that call the external ML API from a static frontend. Use when working with demo widgets, API_URL_BASE/API_TOKEN config, or loading/error states.
---

# Demo Component

## Purpose

This skill describes the rules for building demo components that integrate with external ML APIs.

The goal is to make interactive demos isolated, testable, and safe for a static frontend.

## Base rules

* Each demo may have a fully unique implementation tailored to a specific project.
* A demo works with an external API on the client.
* A production Node.js runtime is not assumed.
* Public environment variables are allowed by the current design.

## Environment variables

The whole API is reached through a single base URL and a single token:

```env
API_URL_BASE=
API_TOKEN=
```

Rules:

* the token is considered public and must not be treated as a secret backend credential;
* the base URL and token must be read through Nuxt's public configuration;
* per-demo endpoint paths are written directly in the code (e.g. `/tasks/iris`), not in configuration;
* do not hardcode the base URL or token in the component.

## Architectural rules

* The demo UI lives in `widgets/project-demo` or in a project-specific composition alongside it.
* Move the request logic into `features/demo-api-request` and/or `shared/api` if it becomes reusable.
* The component must separate the form, the request state, and the result display.
* API errors must be shown to the user in a controlled way.

## Minimal demo scenario

1. The user enters data.
2. The component validates the minimal conditions for submission.
3. A client-side request to the external API is performed.
4. A loading state is shown.
5. The result or an error is shown.

## Testing

Unit tests are required for demo components whenever they contain non-trivial logic:

* input validation;
* error handling;
* response transformation;
* switching between loading and result states.

## Do not

* commit real secrets to `.env`;
* mix the form UI and the low-level HTTP client into one large monolithic file;
* tie a demo to a server runtime that is unavailable in production;
* rely on untestable magic without explicit error and loading states.
