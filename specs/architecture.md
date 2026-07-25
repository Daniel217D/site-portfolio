# Architecture Specification

## Status

Draft v0.1

---

# Architectural Approach

FSD is used.

The project is organized inside the `src/` directory.

Top-level structure:

```text
src/
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
└── shared/
```

Preliminary structure:

```text
src/
├── app/
│
├── pages/
│   ├── home/
│   └── project/
│
├── widgets/
│   ├── project-page/
│   ├── project-presentation/
│   └── project-demo/
│
├── features/
│   └── demo-api-request/
│
├── entities/
│   └── project/
│
└── shared/
    ├── api/
    ├── config/
    ├── lib/
    └── ui/
```

---

# Organization Rules

* Nuxt's architecture is adapted to the FSD approach, not the other way around.
* Pages and UI composition are built through the `pages`, `widgets`, `features`, `entities`, `shared` layers.
* Shared infrastructure dependencies are placed in `shared`.
* The project model is encapsulated in `entities/project`.
* Integration with the demo API is moved into `features/demo-api-request` and `shared/api`.

---

# Project Pages

Each project has:

* a common base template;
* an individual content implementation.

The full set of sections is not yet defined.

Expected sections:

* presentation;
* demo;
* additional materials.

A simple text description of a project is placed directly in the page template.

The presentation is implemented as a separate embeddable component inside the project page.
