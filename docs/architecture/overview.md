# WORLD architecture overview

## Product boundary

WORLD is a creator-oriented Web3D universe. The first milestone focuses on a stable desktop browser experience and clean domain boundaries. Mobile adaptation is a later optimization, so input, layout, rendering quality, and asset loading must remain capability-driven rather than assuming a fixed viewport.

## System context

- **apps/web**: visitor-facing world discovery, 3D spaces, creator profiles and marketplace presentation.
- **apps/api**: authentication boundary, creator and world metadata, catalog, moderation workflows, and signed asset upload/download URLs.
- **apps/admin**: restricted operations console for moderation, support, and platform configuration.
- **packages/3d-engine**: renderer setup, scene lifecycle, camera controls, interaction abstraction, asset loading and performance budgets.
- **packages/types**: canonical domain models and API DTOs.
- **packages/api-client**: generated or hand-maintained typed REST client.
- **infrastructure**: local development services and deployment configuration.

## Architectural principles

1. The API is authoritative for identity, ownership, permissions, listings, and transactions.
2. The browser never receives storage credentials; uploads use short-lived signed URLs.
3. User-generated content is untrusted. Validate metadata, scan uploads, isolate rendering, and provide moderation controls.
4. Keep marketplace catalog, creator publishing, and any regulated payment capabilities behind explicit service boundaries.
5. 3D scenes load progressively with budgets for draw calls, texture memory, geometry, and network payload.
6. Shared domain contracts live in packages/types and are versioned with the application.

## Initial service shape

The API is a modular monolith initially: Identity, Users, Creators, Worlds, Assets, Catalog, Moderation, and Health modules. Split services only when operational evidence justifies it.

## Quality gates

Every pull request should pass formatting, lint, typecheck, unit tests, and production build. Add end-to-end smoke tests for login, world discovery, creator publishing, and moderation before public launch.
