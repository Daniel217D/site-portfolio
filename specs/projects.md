# Projects Specification

## Status

Draft v0.1

---

# Project Model

At this stage, a minimal project model is used.

```ts
interface Project {
  project_name: string
  title: string
  summary: string
}
```

Example:

```ts
export const projects: Project[] = [
  {
    project_name: 'iris',
    title: 'Классификация ирисов',
    summary: 'Демонстрация ML-классификатора ирисов через внешний API.'
  }
]
```

---

# Project Description Rules

* `project_name` is used in routing and for looking up a project.
* `title` is used for display in the catalog and on the project page.
* `summary` is a short description used in SEO metadata and on the project page.
* User-facing project text must be in Russian.
* A simple text description of a project is placed directly in the project page template.
* At this stage, the rest of a project's content is also allowed to be placed directly in the project page code.

---

# Model Extension

The current model is minimal and may be extended later by a separate specification without breaking the base routing schema.
