# CampaignPilot AI

AI-powered campaign management for fashion and clothing brands. Brand identity, campaign strategy, content,
platform adaptation, calendar and human approval, coordinated by specialised AI agents (LangGraph).

**Status:** Milestone 1 (project foundation). No AI features yet. See `docs/` for scope and architecture.

## Requirements

- Python 3.11+ (tested on 3.12)
- Node.js 20+ (tested on 22) and npm
- MongoDB 6+ running locally, or a MongoDB Atlas connection string

## 1. Backend setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt   # runtime + test tools
cp .env.example .env               # then edit MONGODB_URI if needed
uvicorn app.main:app --reload --port 8000
```

Check it: <http://localhost:8000/>, <http://localhost:8000/health>, <http://localhost:8000/health/database>
and the auto-generated API docs at <http://localhost:8000/docs>.

Run tests: `python -m pytest` (inside `backend/` with the virtualenv active).

## 2. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env.local         # sets NEXT_PUBLIC_API_BASE_URL
npm run dev                        # http://localhost:3000
```

## 3. Environment variables

**backend/.env**

| Variable | Default | Meaning |
|---|---|---|
| `APP_NAME` | `CampaignPilot AI` | Name shown by the API |
| `APP_ENV` | `development` | Environment label |
| `MONGODB_URI` | `mongodb://localhost:27017` | MongoDB connection string (secret in production) |
| `MONGODB_DB_NAME` | `campaignpilot` | Database name |
| `MONGODB_TIMEOUT_MS` | `3000` | How long to wait for MongoDB before failing |
| `CORS_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Comma-separated list of allowed frontend origins |

**frontend/.env.local**

| Variable | Default | Meaning |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8000` | Where the backend lives. Public: never put secrets here |

Never commit `.env` or `.env.local`. Only the `.env.example` files are committed.

## 4. Shadcn/ui note

`frontend/components.json` and the Button component were written by hand. To add more components on your machine:

```bash
cd frontend
npx shadcn@latest add card dialog   # example
```

## 5. Deploying to Vercel

See [docs/deployment.md](docs/deployment.md). Short version: two Vercel projects from this one repository
(Root Directory `backend` and Root Directory `frontend`), plus a MongoDB Atlas database.
