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

# Further Detailing

The API's OpenAPI specification will be added later.

Once it exists, a separate API interaction specification must be created, describing:

* request and response contracts;
* error handling;
* timeouts and retries;
* security and public-access restrictions.
