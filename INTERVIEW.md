# Separate previews from visits

Editors want to verify paused campaigns without inflating analytics. The existing redirect and preview paths have drifted apart.

- Share code lookup and missing-code behavior between GET /api/go/:code and GET /api/preview/:code. Unknown codes return JSON with status 404.
- A live visit redirects with 302 and counts exactly once. A paused visit returns 410 and never counts.
- Preview returns JSON with destination and enabled for either state. Never redirect or count a preview.
- Add a Preview control that shows the server response inline. Cover the endpoint behavior with request tests. Preserve the destination allowlist.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
