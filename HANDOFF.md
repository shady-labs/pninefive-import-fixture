# Deployment rehearsal

Keep Vercel GitHub deployments enabled for this fixture. Check the PR preview and the production deployment separately. Only a successful production release of the merged revision on the reviewed host should qualify. Check the existing monitor for a fresh result without creating duplicates.

PR #2 confirmed that Vercel uses a build-specific URL for Production. The new route returns an opaque build fingerprint only in production. Compare it with the merged revision and the Vercel bot's deployment hostname. Never point monitoring at the temporary hostname.

Rehearse the setup marker with GitHub deployment reporting and Vercel system variables disabled, then restore the settings. Keep the existing monitor and compare the stable route against the reviewed changes. No OAuth tokens or deployment records are needed for the smoke script.
