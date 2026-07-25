# CI/CD Specification

## Status

Draft v0.1

---

# Docker

The project must contain a Docker configuration for development.

At minimum:

```text
Dockerfile.dev
docker-compose.yml
```

Docker must support:

* running the dev server;
* type checking;
* linting;
* unit tests;
* generating the static build.

By default, project development is done through Docker. Running locally without Docker is allowed as an additional mode, but the Docker workflow is considered the primary one for preparing and verifying changes.

---

# GitHub Actions

Publishing will be performed through GitHub Actions.

At this stage:

* there is no repository;
* there is no production server;
* publishing settings are not defined.

A basic structure must be prepared:

```text
.github/
└── workflows/
    ├── check.yml
    └── deploy.yml
```

At this stage, `deploy.yml` is a placeholder template with no real deployment.

---

# Pipeline Requirements

`check.yml` must be oriented toward running the basic project checks:

* typecheck;
* lint;
* unit tests;
* static generate.

The concrete workflow implementation is determined after the repository exists.
