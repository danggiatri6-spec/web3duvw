# CI validation

The pull-request CI workflow installs the pnpm workspace, runs workspace
TypeScript checks and builds, then runs API service tests. The API tests cover
the public-world visibility boundary: only published public worlds may be
listed or retrieved without authentication.

The workflow currently installs without a frozen lockfile because a committed
workspace lockfile has not yet been generated. Pinning and committing
`pnpm-lock.yaml` is a follow-up release requirement. A passing workflow is
necessary but does not replace browser testing, database migration rehearsal,
security review or production smoke tests.
