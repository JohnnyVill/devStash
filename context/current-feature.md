# Current Feature

## Stats & Sidebar

Specification: [Stats & Sidebar Spec](features/stats-sidebar-spec.md).

## Status

Completed

## Goals

- Show database-backed stats in the dashboard main area while preserving the current design and layout.
- Show system item types from the database in the sidebar with their icons and links to `/items/[typename]`.
- Show database-backed favorite and recent collections. Keep the stars for favorites and use a colored circle for each recent collection based on its most-used item type.
- Add a “View all collections” link to `/collections` below the collections list.
- Extend the existing `src/lib/db/items.ts` with any database queries the feature requires, using `src/lib/db/collections.ts` as a reference.

## History

- 2026-11-30: Marked **Stats & Sidebar** as Completed.

- 2026-11-30: Implemented **Stats & Sidebar** on `feature/stats-sidebar`. Dashboard stats and navigation now use database records for the demo workspace. The sidebar shows system types, starred favorites, and the six most recently updated collections with dominant-type colors. Added the all-collections page and switched the existing item-type pages to database-backed listings. Lint, production build, and desktop and mobile Chrome checks passed.

- 2026-11-30: Selected **Stats & Sidebar** as the current feature from the [Stats & Sidebar Spec](features/stats-sidebar-spec.md). Status: In Progress.

- 2026-11-10: Completed **Dashboard Items** on `feature/dashboard-items`. Added server-only `src/lib/db/items.ts` with an owner-scoped Prisma query for items, type metadata, and owner-scoped tags. The dashboard Server Component fetches Demo User items alongside the existing collection data and passes serialized records to the interactive dashboard. Restored pinned and up to 10 recently updated items, hid empty pinned sections, and added database type icons, border colors, and type badges while preserving tags, favorites, pin indicators, descriptions, and dates. Item totals and favorites now reflect database records; collection statistics remain database-backed. Retained client-side search across the full fetched workspace, filters, sorting, and grid/list views. Sidebar, profile, and separate type routes remain mock-backed pending later work. Lint, production build including TypeScript, read-only Neon ordering/ownership/serialization checks, temporary empty/pinned/tag render checks, and Chrome checks at 1440px, 390px, and 320px passed. No schema changes or persistent test fixtures were needed.

- 2026-11-10: Selected **Dashboard Items** as the current feature from [the dashboard items specification](features/dashboard-items-spec.md). Status: In Progress.

- 2026-11-10: Completed **Dashboard Collections** on `feature/dashboard-collections`. Added server-only Prisma collection queries scoped to a user, with up to six collections ordered by update time, grouped item/type counts, and total/favorite collection statistics. The dashboard Server Component fetches the seeded Demo User's collections at request time until authentication is implemented. Preserved the card grid, added dominant-type border colors and accessible type icons, and deferred the item sections underneath. The five seeded collections contain 18 items; the layout supports up to six cards without adding dummy records. Sidebar, profile, and item statistics remain mock-backed. Lint, production build (including TypeScript), read-only Neon count/type/empty-owner checks, and headless Chrome checks at 1440px, 390px, and 320px passed. No schema changes were needed.

- 2026-11-10: Selected **Dashboard Collections** as the current feature from [the dashboard collections specification](features/dashboard-collections-spec.md). Status: In Progress.

- 2026-11-05: Completed **Development and Demo Seed Data** on `feature/demo-seed`. Replaced the seed with transactional upserts for Demo User, seven system types with the specified icons/colors, five collections, and 18 sample items. Added `bcryptjs` password hashing with 12 rounds, current email verification, Free access without a subscription, stable fixture IDs, and checks that preserve unrelated owners and billing data. Added `prisma/seed-data.ts`, `npm run db:test:seed`, and updated development/production seed documentation. Seeded Neon and verified two seed runs preserve IDs/counts and unrelated records; final counts are one user, five demo collections, 18 items, and seven system types. Password, ownership, payload, and system metadata checks passed, along with lint, TypeScript, production build, migration status, and a headless Chrome dashboard render check. Dashboard remains mock-backed; no schema migration was needed.

- 2026-11-05: Selected **Development and Demo Seed Data** as the current feature from [the seed specification](features/seed-spec.md). Status: In Progress. Replacing the existing seed file is authorized.

- 2026-11-05: Archived **Prisma + Neon PostgreSQL Setup**. Status: Completed. Specification: [Database setup requirements](features/database-spec.md). Goals: set up Prisma 7 with Neon serverless PostgreSQL following the Prisma 7 guides; create the initial schema from the project overview with NextAuth models; add indexes and explicit deletion rules; separate Neon development and production branches; use versioned migrations, verify migration status, and deploy production migrations with `prisma migrate deploy`.

- 2026-11-05: Completed **Prisma + Neon PostgreSQL Setup** on `feature/neon-prisma`. Pinned Prisma CLI, client, and Neon adapter to 7.10.1; added the generated-client configuration, server-only singleton, initial domain and NextAuth schema, indexes, deletion rules, SQL type constraints, and an idempotent seven-type seed. Created the initial migration with `prisma migrate dev`, applied it to the configured Neon development database, and verified migration status is up to date. Neon adapter CRUD/rollback checks, SQL relation/constraint checks, repeat seeding, schema validation, lint, TypeScript, and production build passed; headless Chrome verified the dashboard renders. Added environment examples, database scripts, and development/production migration documentation. Dashboard data remains mock-backed; authentication flows are outside this setup feature.

- 2026-11-05: Started **Prisma + Neon PostgreSQL Setup** from [the database specification](features/database-spec.md). Status: In Progress.

- 2026-10-16: Archived **Dashboard UI Phase 3** — Build the dashboard main area using the existing mock data. Status: Completed. Specification: [Dashboard UI Phase 3](features/dashboard-phase-3-spec.md). Goals: main area to the right of the sidebar; recent collections; pinned items; 10 recent items; four stats cards for item count, collection count, favorite items, and favorite collections.

- 2026-10-16: Completed Dashboard UI Phase 3 on `feature/dashboard-phase-3`. Added recent collection cards, a pinned-items section, and up to 10 recently updated items alongside the four existing stats cards. Reused item cards and preserved search, collection/type filters, sorting, grid/list views, and mobile navigation. ESLint and production build passed. Chrome verified desktop and 390px/320px layouts and interactions; temporary render checks verified the newest-10 limit with 14 items and empty-workspace/no-pins states. Existing mock data remains unchanged and contains six items.

- 2026-10-16: Started Dashboard UI Phase 3 from [the phase 3 specification](features/dashboard-phase-3-spec.md).

- 2026-10-16: Archived **Dashboard UI Phase 2** — Build the dashboard sidebar and responsive drawer using the existing mock data. Status: Completed. Specification: [Dashboard UI Phase 2](features/dashboard-phase-2-spec.md). Goals: collapsible sidebar; item-type links to `/items/TYPE` (for example, `/items/snippets`); favorite and most recent collections; user avatar area at the bottom; drawer icon to open and close the sidebar; always use a drawer on mobile.

- 2026-10-16: Fixed the default home URL showing only the original DevStash placeholder by redirecting `/` to `/dashboard`. Verified the running development server returns a 307 redirect and the dashboard renders successfully. ESLint and production build passed.

- 2026-10-16: Completed Dashboard UI Phase 2 on `feature/dashboard-phase-2`. Added working `/items/TYPE` links and mock-backed type pages, recent collections ordered by item usage, and drawer cleanup on desktop resize. Preserved collapsible desktop navigation, favorite collections, and the bottom user area. ESLint and production build passed; headless Chrome verified desktop collapse/expand, mobile drawer navigation, Escape and focus restoration, responsive resizing, all seven type routes, and unknown-type 404 handling.

- 2026-10-16: Selected Dashboard UI Phase 2 as the current feature, following `context/features/dashboard-phase-2-spec.md`.

- 2026-10-16: Built screenshot-inspired dashboard shell on feature/dashboard-shell. Added desktop sidebar, accessible mobile drawer, user area, searchable mock item cards, statistics, sorting, and grid/list views. ESLint and production build passed; desktop and narrow layouts visually checked in headless Chrome. Uses local mock data; creation and persistence remain deferred.

- 2026-10-16: Implemented Dashboard UI Phase 1 on `feature/dashboard-phase-1`: initialized shadcn/ui, installed Button and Input, added `/dashboard` with a responsive dark shell, display-only top bar, and sidebar/main placeholders. Production build and ESLint passed; verified HTTP 200 and desktop/mobile layouts in headless Chrome.
- 2026-10-16: Started Dashboard UI Phase 1 from the phase 1 specification.
- 2026-10-16: Added typed dashboard mock data. Production build and ESLint passed. No UI changes were needed.
