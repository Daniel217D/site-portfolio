---
name: fsd-rules
description: Working rules for Feature-Sliced Design — layer responsibilities and code placement decisions. Use when making architectural decisions about widgets/features/entities/shared.
---

# FSD Rules

## Purpose

This skill captures the working rules for using FSD in the project.

The goal is to help the agent make consistent architectural decisions when adding new pages, widgets, and integrations.

## Core principle

The Nuxt architecture adapts to the FSD approach, not the other way around.

This means:

* first determine the layer of responsibility;
* then choose how to integrate with Nuxt;
* framework constraints must not blur the boundaries of domain layers without reason.

## Layers

`pages`

* assembles a page from widgets and entities;
* must not hold low-level API utilities;
* contains route-level composition.

`widgets`

* contains large interface blocks;
* may compose several features and entities;
* must not become a dumping ground for random components.

`features`

* contains user scenarios and applied interactivity;
* isolates the logic of interacting with the demo API;
* must have a clear functional boundary.

`entities`

* describes domain entities;
* in the current project this is primarily `project`;
* must not depend on page-level composition.

`shared`

* contains reusable API clients, config, utilities, and base UI;
* must not know about specific project pages;
* serves as the infrastructure foundation.

## Practical rules

* Do not push code up into higher layers "just in case".
* Do not drop domain logic into `shared` if it belongs to a specific feature.
* If a component is needed by only one page, do not make it global ahead of time.
* If the demo logic is unique to a project, keep it next to the corresponding feature/widget composition.
* If recurring patterns appear, extract them after the second or third confirmed use.

## When to update the specification

Update `specs/architecture.md` if:

* a new layer or a mandatory sub-layer appears;
* a code placement rule changes;
* a new stable architectural pattern is added;
* the boundaries between `widgets`, `features`, `entities`, and `shared` change.
