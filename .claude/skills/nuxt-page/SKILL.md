---
name: nuxt-page
description: How to create Nuxt pages compatibly with FSD and SSG (routes /, /p, /p/:project_name). Use when adding or changing pages and routes.
---

# Nuxt Page

## Purpose

This skill describes how to create new Nuxt pages within the current project.

The goal is to make pages structurally predictable and compatible with FSD and SSG.

## Project routes

The following routes are supported:

```text
/                home page
/p               project catalog
/p/:project_name project page
```

`project_name` is the primary project identifier in the URL.

## Page rules

* A page should solve a route-level task, not hold all the logic in one file.
* User-facing page text must be in Russian.
* Do not add multilingual support or i18n infrastructure without a dedicated specification.
* A simple text description of a project may be placed directly in the page template.
* A presentation is included as a separate embeddable component.
* A demo is included as a separate UI block or a widget/feature composition.
* The project page must look up the project by `project_name`.

## What to keep in a page

Appropriate for a page:

* assembling the layout and main sections;
* binding route params to domain data;
* connecting the project's widgets;
* page-level SEO and metadata.

Not appropriate for a page:

* low-level API requests;
* reusable UI elements;
* complex interactive demo logic;
* infrastructure utilities.

## SSG constraints

* The solution must be compatible with static generation.
* You cannot rely on a mandatory production Node.js runtime.
* Client-side interactivity must degrade predictably if the external API is unavailable.

## New page checklist

1. Update the specification if a route or page behavior changes.
2. Choose the page's location in `src/pages`.
3. Connect the project data via `project_name`.
4. Move the presentation and demo into separate components if they are non-trivial.
5. Verify that the page structure does not break FSD boundaries.
