# pninefive import rehearsal

This disposable Next.js service tests GitHub setup and production detection. PR #1 added the reviewed health endpoint and its test. No secrets or customer data belong here.

Use Node 24 and run `npm ci`, `npm test` and `npm run build`. After deployment run `node scripts/check-health.mjs` to verify the public production endpoint. The script never creates a deployment or monitor.

The route returns a production-only build fingerprint in a response header so the importer can verify the deployed version on the stable URL. The JSON body stays unchanged.

The current route also reports a public setup marker so production monitoring works when Vercel system variables and GitHub deployment reporting are off. Preview environments explicitly identified by Vercel report preview instead. The marker never grants access.
