# Demo API Specification

## Status

Draft v0.1

---

# Purpose

Each project's demo interacts with a separate external API.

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

Required variables:

```env
NUXT_PUBLIC_DEMO_API_URL=
NUXT_PUBLIC_DEMO_API_KEY=
```

Rules:

* `NUXT_PUBLIC_DEMO_API_URL` is available on the client.
* `NUXT_PUBLIC_DEMO_API_KEY` is public and available on the client by the current design.
* A production Node.js runtime is not assumed, so the demo integration is designed as client-side.

---

# Iris Demo API (first concrete integration)

The first real demo integrates with the Iris classification API.

## Endpoint

```text
POST <NUXT_PUBLIC_DEMO_API_URL>
Authorization: Bearer <NUXT_PUBLIC_DEMO_API_KEY>
Content-Type: application/json
```

`NUXT_PUBLIC_DEMO_API_URL` points directly at the Iris task endpoint (e.g. `http://localhost:9500/tasks/iris` in local development).

## Request

Each feature is an array of samples. The demo submits a single sample, i.e. arrays of length 1.

```json
{
  "sepal_length": [5.1],
  "sepal_width": [3.5],
  "petal_length": [1.4],
  "petal_width": [0.2]
}
```

## Response

The API is a synchronous facade over a queue: it returns the result in the same response.

```json
{
  "task_id": "58b26df9-4ccb-4e3f-9fa4-fda5c4e3a52c",
  "status": "done",
  "result": ["setosa"]
}
```

* `status` is `"done"` or `"error"`.
* `result` is an array of predicted class labels, aligned with the input samples. The demo reads `result[0]`.

## Error handling

* `status: "error"` — the model failed; `result` carries the error text. Show a controlled error to the user.
* HTTP `504` — the model did not respond within the API timeout. Show a timeout error.
* HTTP `401` — missing/invalid key.
* Network/CORS failure — show a generic controlled error; the demo must degrade predictably.

## CORS and security

* The Iris API must send CORS headers allowing the site origin and the `Authorization` header, so the static client can call it directly from the browser.
* `NUXT_PUBLIC_DEMO_API_KEY` is public by design; treating the API token as a public demo key grants public access to the API. A dedicated public demo key or a token-free public demo endpoint is deferred to a later specification.

---

# Further Detailing

The API's full OpenAPI specification will be added later.

Once it exists, this specification should be expanded to cover additional endpoints, retries, and stricter public-access restrictions.
