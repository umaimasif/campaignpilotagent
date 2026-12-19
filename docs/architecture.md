# Architecture (initial)

## Overview

Two independent apps in one repository. They only talk through HTTP.

```
Browser ── Next.js (frontend, :3000) ── HTTP/JSON ── FastAPI (backend, :8000) ── MongoDB
```

## Backend (`backend/app`)

| Folder | Job |
|---|---|
| `api/` | HTTP routes (thin: validate input, call services, return output) |
| `core/` | Settings (`config.py`) and error handling (`errors.py`) |
| `db/` | MongoDB connection (`mongo.py`) |
| `models/` | Database document models (empty for now) |
| `schemas/` | Pydantic request/response schemas |
| `services/` | Business logic (empty for now) |
| `agents/` | LangGraph agents (empty for now) |

### Decisions

- **Settings from environment variables** via `pydantic-settings`: no secrets in code. This is the one extra dependency beyond the stack list; it is the standard FastAPI approach.
- **PyMongo async API** (`AsyncMongoClient`): one client created at startup, closed at shutdown (FastAPI lifespan).
- **PyMongo connects lazily.** Starting the API never fails because MongoDB is down; `/health/database` sends a real `ping` and returns `503` if it fails.
- **Safe errors:** real errors are logged on the server; clients get generic messages only. Validation errors do not echo the submitted input.
- **CORS** allows only origins listed in `CORS_ORIGINS` (never `*`).

### Endpoints

| Method | Path | Meaning |
|---|---|---|
| GET | `/` | API name and message |
| GET | `/health` | API process is alive (no database call) |
| GET | `/health/database` | Real MongoDB `ping`. `200` ok, `503` unavailable |

## Frontend (`frontend/src`)

- Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui-style components.
- `lib/config.ts`: backend URL from `NEXT_PUBLIC_API_BASE_URL`.
- `lib/api.ts`: small typed fetch wrapper with timeout and safe errors.
- `components/layout/`: app shell and navigation. Pages not built yet are shown disabled.
- `components/system-status.tsx`: calls `/health` and `/health/database` and shows the result.
- Fonts (Bodoni Moda, Hanken Grotesk) are self-hosted through npm packages.

## Planned (not built)

LangGraph orchestration with MongoDB checkpoints, a provider interface for LLMs, and human approval gates. These will be proposed and approved before implementation.

## Known limits of Milestone 1

- The MongoDB success path was not tested against a real database in the build environment (MongoDB was not installed there). Only the failure path (`503`) was exercised for real; the success path has a stub unit test only.
- shadcn CLI could not run offline, so `components.json` and Button were created by hand.
- The UI was not viewed in a real browser; it was only compiled, linted, type-checked and fetched over HTTP.
