---
name: project-structure
description: Rules for placing new files across FSD layers in src/ (app/pages/widgets/features/entities/shared). Use when creating files and deciding which layer the code belongs in.
---

# Project Structure

## Purpose

This skill describes the base project structure and the rules for placing new files.

The goal is to maintain a consistent code organization and avoid blurring the FSD layers as the project grows.

## Base structure

The project is organized inside `src/`:

```text
src/
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
└── shared/
```

Preliminary project structure:

```text
src/
├── app/
├── pages/
│   ├── home/
│   └── project/
├── widgets/
│   ├── project-page/
│   ├── project-presentation/
│   └── project-demo/
├── features/
│   └── demo-api-request/
├── entities/
│   └── project/
└── shared/
    ├── api/
    ├── config/
    ├── lib/
    └── ui/
```

## Placement rules

* New files are first mapped to an FSD layer, and only then to a technical Nuxt implementation.
* Global configuration, providers, and app-level wiring go in `src/app`.
* Route scenarios and page-level composition go in `src/pages`.
* Large composite interface blocks go in `src/widgets`.
* User actions and applied logic go in `src/features`.
* Business entities and their minimal model go in `src/entities`.
* Reusable infrastructure and base UI go in `src/shared`.

## Change rules

* Do not add new top-level directories without a specific need and a specification update.
* Do not move code between layers without an explainable reason.
* Do not mix page composition, feature logic, and shared utilities in one place.
* If the project structure changes, update the architecture specification first.

## Checklist before adding a file

1. Determine whether it is a `page`, `widget`, `feature`, `entity`, or `shared`.
2. Check whether a suitable place already exists in the current structure.
3. Choose a directory name by domain meaning, not by a technical detail.
4. Add the file to the minimally sufficient layer.
5. Update the specification if the change affects architectural rules.
