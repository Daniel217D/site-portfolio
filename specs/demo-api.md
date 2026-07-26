# Demo API Specification

## Status

Draft v0.1

---

# Purpose

Each project's demo interacts with the shared ML API through its own endpoint.

A fully unique demo interface implementation is allowed for each project.

---

# API Domain

Base API domain:

```text
demo.<site-domain>
```

The specific production domain is not yet defined.

---

# Environment Configuration

The whole ML API is reached through a single base URL and a single token. Endpoint paths are written directly in the code, not in configuration.

```env
API_URL_BASE=
API_TOKEN=
```

Rules:

* `API_URL_BASE` is the base URL of the API without a trailing slash; per-demo endpoint paths (e.g. `/tasks/iris`) are hardcoded in the client.
* `API_TOKEN` is a single token for the whole API.
* Both are exposed to the client through Nuxt public runtime config; `API_TOKEN` is public by the current design.
* A production Node.js runtime is not assumed, so the demo integration is designed as client-side.

---

# Iris Demo API (first concrete integration)

The first real demo integrates with the Iris classification API.

## Endpoint

```text
POST <API_URL_BASE>/tasks/iris
Authorization: Bearer <API_TOKEN>
Content-Type: application/json
```

The `/tasks/iris` path is hardcoded in the client; `API_URL_BASE` is e.g. `http://localhost:9500` in local development.

## Request

Each feature is an array of samples. The demo submits one entry per form row, so the arrays have length N (one value per row).

```json
{
  "sepal_length": [5.1, 6.3],
  "sepal_width": [3.5, 3.3],
  "petal_length": [1.4, 6.0],
  "petal_width": [0.2, 2.5]
}
```

## Response

The API is a synchronous facade over a queue: it returns the result in the same response.

```json
{
  "task_id": "58b26df9-4ccb-4e3f-9fa4-fda5c4e3a52c",
  "status": "done",
  "result": ["setosa", "virginica"]
}
```

* `status` is `"done"` or `"error"`.
* `result` is an array of predicted class labels, aligned by index with the input samples. The demo shows `result[i]` next to form row `i`, and treats a length mismatch as an error.

## Error handling

* `status: "error"` — the model failed; `result` carries the error text. Show a controlled error to the user.
* HTTP `504` — the model did not respond within the API timeout. Show a timeout error.
* HTTP `401` — missing/invalid key.
* Network/CORS failure — show a generic controlled error; the demo must degrade predictably.

## CORS and security

* The Iris API must send CORS headers allowing the site origin and the `Authorization` header, so the static client can call it directly from the browser.
* `API_TOKEN` is public by design; using the single API token on the client grants public access to the API. A dedicated public demo key or a token-free public demo endpoint is deferred to a later specification.

---

# Further Detailing

The API's full OpenAPI specification will be added later.

Once it exists, this specification should be expanded to cover additional endpoints, retries, and stricter public-access restrictions.
