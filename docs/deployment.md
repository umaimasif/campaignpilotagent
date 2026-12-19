# Deploying CampaignPilot to Vercel

Plan: **two Vercel projects** from the same Git repository, plus **MongoDB Atlas**.

| Piece | Where it runs | Vercel "Root Directory" |
|---|---|---|
| Frontend (Next.js) | Vercel project 1 | `frontend` |
| Backend (FastAPI) | Vercel project 2 | `backend` |
| Database | MongoDB Atlas (free tier is fine) | n/a |

`localhost` MongoDB cannot work on Vercel, because Vercel's servers cannot see your computer.

## Order matters

1. Create the Atlas database.
2. Deploy the backend. Copy its URL.
3. Deploy the frontend using the backend URL.
4. Go back to the backend and set `CORS_ORIGINS` to the frontend URL, then redeploy the backend.

## Step 1: MongoDB Atlas

1. Create a free cluster at <https://cloud.mongodb.com>.
2. Create a database user with a strong password.
3. Network Access: Vercel servers use changing IP addresses, so Atlas must accept connections from them
   (commonly `0.0.0.0/0`, "anywhere"). That is only safe with a strong password. Check Atlas/Vercel docs for
   stricter options on your plan.
4. Copy the connection string (`mongodb+srv://...`). It is your `MONGODB_URI`.

## Step 2: Backend project

1. Push the repository to GitHub.
2. Vercel dashboard: **Add New > Project**, import the repository.
3. Set **Root Directory** to `backend`. Vercel detects FastAPI from `requirements.txt` and finds `app` in `app/main.py`.
4. Add environment variables (Settings > Environment Variables):

   | Name | Value |
   |---|---|
   | `MONGODB_URI` | your Atlas connection string |
   | `MONGODB_DB_NAME` | `campaignpilot` |
   | `APP_ENV` | `production` |
   | `CORS_ORIGINS` | `https://YOUR-FRONTEND.vercel.app` (set after step 3) |

5. Deploy. Open `https://YOUR-BACKEND.vercel.app/health` and `/health/database`. The second must return `"status":"ok"`.

## Step 3: Frontend project

1. Import the same repository again as a second project.
2. Set **Root Directory** to `frontend`.
3. Add `NEXT_PUBLIC_API_BASE_URL` = `https://YOUR-BACKEND.vercel.app` (no trailing slash needed).
4. Deploy.

**Important:** `NEXT_PUBLIC_*` values are written into the frontend at *build time*. If you change this variable
later, you must redeploy the frontend, or it keeps using the old value.

## Step 4: CORS

Set the backend's `CORS_ORIGINS` to the exact frontend URL (`https://...`, no trailing slash), then redeploy
the backend. For several origins, separate them with commas. Preview deployments have different URLs, so they
are blocked until you add them. This strictness is intentional (security rule: no `*`).

## Not yet verified

This guide follows Vercel's current FastAPI documentation, but the deployment itself was **not** run by the
author (no Vercel or Atlas account was available). Treat the first deploy as the real test and report any errors.

## Known risks for later milestones

- Vercel runs the backend as serverless functions with a maximum run time. Long AI workflows (LangGraph agents)
  may need background jobs or queues. This will be proposed and approved before it is built.
- Large dependencies (LangGraph, LLM SDKs) increase the function bundle size.
