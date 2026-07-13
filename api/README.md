# Snapurl API

Rails API backend for Snapurl, a URL shortener. Provides endpoints to create short links and resolve slugs back to their original URL.

## Requirements

* Ruby 3.3.0
* SQLite 3.8+

## Setup

```bash
bundle install
bin/rails db:prepare
bin/rails server
```

The API runs on `http://localhost:3001` by default and expects the frontend at `http://localhost:3003` (see `config/initializers/cors.rb`).

## Endpoints

* `POST /links` — create a short link from `{ "link": { "original_url": "..." } }`
* `GET /:slug` — resolve a slug to its original URL

## Testing

```bash
bin/rails test
```

## Deployment

Deployed via [Kamal](https://kamal-deploy.org). See `config/deploy.yml`.
