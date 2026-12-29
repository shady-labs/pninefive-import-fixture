# pninefive import rehearsal

A disposable Next.js App Router service for testing a reviewable health endpoint. No accounts or environment variables are needed. Use Node 24 and run `npm ci`, `npm test` and `npm run build`. The initial deployment serves a static home page. A later import should propose only a health handler and its test.

After deploying the approved change, check the production response and the first scheduled monitor result. Remove the test monitor and installation when the rehearsal is over.
