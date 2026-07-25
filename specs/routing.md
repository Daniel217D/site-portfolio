# Routing Specification

## Status

Draft v0.1

---

# Routes

```text
/          Home page
/p         Project catalog
/p/:project_name   Project page
```

---

# Routing Rules

* `project_name` is the primary project identifier in the URL.
* Each project corresponds to a separate page at the route `/p/:project_name`.
* The presentation and demo are displayed as parts of the project page, not as separate routes.
