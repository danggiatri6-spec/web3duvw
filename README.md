# WORLD — Web3D Creator Universe

WORLD is a PC-first Web3D creator platform built as a TypeScript monorepo. The initial architecture separates the 3D runtime, web experience, API, creator/admin surfaces, shared contracts, and infrastructure.

## Technology baseline

- Web: React + TypeScript + Vite
- 3D: Three.js + React Three Fiber + Drei
- API: NestJS + REST + OpenAPI
- Data: PostgreSQL
- Assets: S3-compatible object storage
- Workspace: pnpm + Turborepo
- Delivery: Docker; GitHub Actions to be added in the DevOps workstream

## Repository layout

```
apps/
  web/                 # Public WORLD experience
  api/                 # NestJS API
  admin/               # Internal administration
packages/
  3d-engine/           # Reusable R3F runtime and scene primitives
  ui/                  # Shared React UI
  types/               # Shared domain/API types
  config/              # Shared TS/ESLint configuration
  api-client/          # Typed API client
infrastructure/        # Docker and deployment assets
docs/                  # Architecture, API and engineering decisions
```

## Getting started

Requirements: Node.js 20+, pnpm 9+.

```bash
corepack enable
pnpm install
pnpm dev
```

Apps and packages are being scaffolded in the initial engineering milestone. See [docs/architecture/overview.md](docs/architecture/overview.md).

## Working agreements

- Keep `main` releasable; integrate work through pull requests.
- Base feature branches on `develop`.
- Use shared contracts in `packages/types`; do not duplicate API models.
- Keep the initial experience desktop-first while avoiding hard-coded desktop-only assumptions.
- Never commit secrets, private keys, production credentials, or user-uploaded private assets.
