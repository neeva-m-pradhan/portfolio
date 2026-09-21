---
description: Run typecheck, lint, and build to verify the project is in a shippable state
---

Run, in order, stopping and reporting at the first failure:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm run build`

Summarize pass/fail for each step. Don't attempt to fix unrelated
pre-existing issues unless I ask — just report what's failing and why.
