# Waypoint · Short links

Open campaign links, track visits and pause distribution. This is a local, single-user interview sandbox with fictional data.

## Run locally

Use Ruby 3.3+ with Bundler 4, Node 24+ and npm. Run `bash bin/dev` from
the root. It installs dependencies, prepares an empty SQLite database and starts
Rails on port 3000 and Vite on port 5173. Open http://127.0.0.1:5173
once both servers are ready. Use Ctrl+C to stop. Run one app at a time.

## Backend assessment · 60 minutes after setup

The React screen uses [sample JSON](web/src/sample.json). Try the controls to
preview requests. **Use Rails API** switches to real requests and exposes the
API console. Only `GET /api/health` works at first. A missing list route is expected.
Return to **View sample data** at any time. No frontend work is required.

Design a schema, load the [starting data](sample-data/existing.csv) and implement
the contract below. You can seed from JSON or CSV. Use fictional records only.
Return a JSON array matching the sample for `GET /api/links`.
Persist changes across reloads. Return 404 for missing IDs and 422 for invalid
input with a JSON `error` message. A rejected write must leave data unchanged.

- PATCH /api/links/:id/toggle pauses or resumes a link and returns the updated record.
- GET /api/go/:code redirects a live code with 302 and increments visits once. A paused code returns 410 and an unknown code returns 404. Neither may increment visits.
- Redirect only to the three exact HTTPS destinations in the sample. Ignore any URL supplied in the request. Refresh visits in the UI to see the new count.

Add request specs for success, a boundary and a rejection. Demonstrate the
workflow in Rails mode and explain one tradeoff. Reserve five minutes for review.

### Optional follow-up · separate from the hour

Validate a campaign feed by code. Reject unapproved destinations and retain existing visit counts. Use [the next file](sample-data/new-drop.csv).
Explain what happens when the same file arrives twice.

## Verify

After setup, run from the repository root with no external DATABASE_URL set.

```sh
RAILS_ENV=test ruby bin/rails db:prepare
bundle exec rspec
npm --prefix web test
npm --prefix web run build
```

Use a fresh clone for each attempt. The assessment uses separate SQLite files.
The starter tests cover the shell. Add tests for your own implementation.
