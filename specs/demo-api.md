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

# Iris Draw Demo (second interface)

A second, illustrative interface for the same Iris endpoint. It trades the numeric form for a drawing surface, but reuses the same client (`shared/api/iris`) and the same request/response contract.

## Interaction

* The input canvas shows **two rhombuses stacked vertically** — the upper one is the petal, the lower one is the sepal. Each rhombus has a vertical and a horizontal diagonal, drawn as golden double-arrows, that the user drags by its vertices.
* Each rhombus maps its diagonals to that part's two features: the **vertical** diagonal is the length, the **horizontal** diagonal is the width. A dragged half-diagonal (in px) maps linearly to the feature's realistic range:
  * sepal length `4.3–7.9`, sepal width `2.0–4.4`, petal length `1.0–6.9`, petal width `0.1–2.5`.
* Three preset buttons (Setosa / Versicolor / Virginica) fill the rhombuses with that species' median measurements and predict at once.
* There is **no submit button**. When the user stops dragging, a debounced prediction fires automatically; the page also predicts the default sample on load.
* The request is a single sample: the same `POST /tasks/iris` endpoint, with each feature array of length 1. `result[0]` is the predicted species.
* The predicted species is rendered as a stylised iris on a second (output) canvas — three drooping falls, three upright standards, and a yellow beard; setosa, versicolor, and virginica differ in petal size and colour. Real photographs may replace the illustration in a later iteration.

## States

Same `idle | loading | success | error` contract as the form demo. Errors (network/CORS, `401`, `504`, `status: "error"`) are surfaced in a controlled way and the canvases degrade predictably (the output canvas shows an idle/loading/error placeholder instead of a flower).

---

# Further Detailing

The API's full OpenAPI specification will be added later.

Once it exists, this specification should be expanded to cover additional endpoints, retries, and stricter public-access restrictions.
