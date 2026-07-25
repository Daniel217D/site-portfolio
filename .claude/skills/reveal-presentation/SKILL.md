---
name: reveal-presentation
description: Rules for embedding Reveal.js presentations into project pages. Use when adding or changing a project's presentation component.
---

# Reveal Presentation

## Purpose

This skill describes the rules for integrating Reveal.js presentations into project pages.

The goal is to make presentations consistent in their role within the interface and not to move them into a separate mode without need.

## Role of a presentation

* A presentation is part of a project page.
* A presentation is embedded as a separate component.
* A presentation must not require a separate route by default.

## Allowed content

Reveal.js presentations may contain:

* animations;
* step-by-step content reveal;
* interactive elements;
* charts;
* visualizations.

## Architectural rules

* The presentation component lives in `widgets/project-presentation` or next to the project page if the implementation is highly specific.
* Page-level code only wires up the presentation and does not hold its entire internal logic once it grows noticeably.
* Reveal.js initialization must be compatible with client-side rendering and must not break SSG.

## Practical recommendations

* Initialize Reveal.js only where the browser DOM is available.
* Make sure the page does not become completely useless without JS.
* Separate slide content from initialization plumbing where it helps readability.
* Do not mix demo API logic with the presentation component without need.

## When to update the specifications

Update the specifications if:

* a separate presentation display mode appears;
* the way it is embedded into the project page changes;
* mandatory shared rules for all presentations appear.
