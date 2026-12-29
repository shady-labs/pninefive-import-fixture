# Deployment rehearsal

Keep Vercel GitHub deployments enabled for this fixture. Check the PR preview and the production deployment separately. Only a successful production release of the merged revision on the reviewed host should qualify. Check the existing monitor for a fresh result without creating duplicates.

PR #2 confirmed that Vercel uses a build-specific URL for Production. The new route returns an opaque build fingerprint only in production. Compare it with the merged revision and the Vercel bot's deployment hostname. Never point monitoring at the temporary hostname.
