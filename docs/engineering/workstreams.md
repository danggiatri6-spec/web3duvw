# Engineering workstreams

All workstreams are independent Git branches based on `develop`. Merge through pull requests after CI checks and contract review.

## A — 3D engine
Own `packages/3d-engine`: R3F canvas bootstrap, camera/input abstraction, scene graph conventions, asset pipeline, loading/error states, performance instrumentation and sample scene.

## B — Web frontend
Own `apps/web` and shared UI integration: routing, application shell, responsive foundations, world discovery, creator profile and 3D engine integration.

## C — Backend
Own `apps/api`: NestJS bootstrap, PostgreSQL/ORM decision record, health endpoint, auth boundary, domain modules, OpenAPI and validation.

## D — Creator center and marketplace
Own creator publishing flows, world metadata, catalog presentation, asset management UX, listing lifecycle and moderation-aware workflows. Coordinate API contracts with C.

## E — Security, testing and delivery
Own threat model, dependency policy, CI, Docker, environment templates, test strategy, upload security, content moderation hooks, observability and deployment runbooks.

## Integration rules
- A and B agree on the engine public API before integration.
- C publishes DTOs/OpenAPI; D consumes shared contracts rather than inventing parallel shapes.
- E supplies CI and security gates early; all workstreams must keep them green.
- No real payment processing or custody logic in the initial scaffold.
