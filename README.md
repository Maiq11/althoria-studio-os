# ALTHORIA Studio OS

Monorepo skeleton for ALTHORIA Studio OS. This repository currently contains
**scaffolding and configuration only** — no business logic or application
features have been implemented yet.

## Tech stack

| Layer      | Choice                                             |
| ---------- | --------------------------------------------------- |
| Frontend   | Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui |
| Backend    | FastAPI + Python 3.12, managed with [uv](https://docs.astral.sh/uv/) |
| Database   | [Supabase](https://supabase.com) (Postgres, Auth, Storage) — **not provisioned yet** |
| Monorepo   | pnpm workspaces + [Turborepo](https://turbo.build) |
| Containers | Docker (per-app Dockerfiles + docker-compose for local dev) |
| CI         | GitHub Actions (lint, typecheck, build/test — no deployment) |

## Repository layout

```
althoria-studio-os/
├── apps/
│   ├── web/            # Next.js frontend
│   └── api/             # FastAPI backend
├── packages/
│   ├── typescript-config/  # Shared tsconfig bases
│   └── eslint-config/      # Shared ESLint flat configs
├── supabase/
│   ├── config.toml         # Local Supabase CLI config
│   └── migrations/         # Empty — no migrations yet
├── .github/workflows/      # CI: web-ci.yml, api-ci.yml
├── docker-compose.yml       # Local dev orchestration for web + api
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

### Why this structure

- **`apps/` vs `packages/`** — `apps/*` are deployable applications; `packages/*`
  are shared, non-deployable code (config, eventually shared types/UI).
  This is the standard Turborepo convention.
- **Turborepo orchestrates both apps, including the Python one.** `apps/api`
  has a thin `package.json` whose scripts (`dev`, `lint`, `typecheck`, `test`)
  shell out to `uv run ...`. This lets a single command
  (`pnpm turbo run lint`) fan out across the Next.js and FastAPI apps without
  a second task runner.
- **`supabase/` holds only CLI configuration.** `config.toml` and an empty
  `migrations/` directory represent the structure `supabase init` produces.
  No migrations have been written or run, and the project is not linked to a
  remote Supabase project.
- **Docker excludes the Supabase local stack.** `supabase start` manages its
  own Postgres/Auth/Storage containers via the Supabase CLI; mixing that with
  `docker-compose.yml` would cause two systems to fight over the same
  containers. Run them side by side instead (see below).
- **CI is split per app** (`web-ci.yml`, `api-ci.yml`), each path-scoped so a
  frontend-only change doesn't trigger the Python pipeline and vice versa.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20+
- [pnpm](https://pnpm.io) 9+ (`corepack enable` will pick up the pinned version)
- [uv](https://docs.astral.sh/uv/) (Python 3.12 is installed automatically by `uv`)
- [Docker](https://www.docker.com/) (optional, for containerized local dev)
- [Supabase CLI](https://supabase.com/docs/guides/cli) (optional, only needed once you start provisioning the database)

### Install dependencies

```bash
pnpm install
```

### Environment variables

Copy the example env files and fill in real values once a Supabase project exists:

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

### Run locally (native tooling)

```bash
pnpm dev
```

This runs `apps/web` (`next dev` on port 3000) and `apps/api`
(`uvicorn --reload` on port 8000) in parallel via Turborepo.

### Run locally (Docker)

```bash
docker compose up --build
```

### Database (Supabase)

No migrations exist yet. When ready to start provisioning:

```bash
cd supabase
supabase start   # spins up the local Supabase stack
```

Migrations should be added under `supabase/migrations/` using
`supabase migration new <name>` — none have been created as part of this
skeleton.

## Common commands

Run from the repository root, fanned out by Turborepo to every app that
defines the script:

| Command             | Description                          |
| -------------------- | ------------------------------------- |
| `pnpm dev`           | Start web + api in dev mode           |
| `pnpm build`         | Production build (web) / `uv sync` (api) |
| `pnpm lint`          | ESLint (web) / Ruff (api)             |
| `pnpm typecheck`     | `tsc --noEmit` (web) / mypy (api)     |
| `pnpm test`          | pytest (api) — web has no tests yet   |

## Status

This is a skeleton: no business logic, no application features, no database
migrations. It exists to establish tooling, structure, and conventions before
feature work begins.
