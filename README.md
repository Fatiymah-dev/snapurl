# Snapurl

A URL shortener with a Rails JSON API backend and a Next.js frontend.

## Structure

* `api/` — Rails API that creates short links and resolves slugs to their original URL
* `web/` — Next.js frontend for creating and following short links

## Getting started

**API** (see `api/README.md`):

```bash
cd api
bundle install
bin/rails db:prepare
bin/rails server
```

**Web** (see `web/README.md`):

```bash
cd web
npm install
npm run dev
```

The web app expects the API at `http://localhost:3001`; the API expects the web app at `http://localhost:3003`.
