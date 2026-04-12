# UpTown Lead CRM

Real-estate lead CRM: **Express + Prisma + Neon** API and **React (Vite)** UI (aligned with [uptownspaces.in](https://www.uptownspaces.in/)).

---

## Quick start (two commands)

Do this **from the `lead-crm` folder** (the one that contains this `README.md`).

1. **Install everything once**

   ```bash
   npm install
   ```

   That installs the root app plus **server** and **client** (npm workspaces).

2. **Start API + website together**

   ```bash
   npm run dev
   ```

   Same thing as:

   ```bash
   npm run all
   ```

   - **API:** [http://localhost:4000](http://localhost:4000) (health: `/api/health`)
   - **Browser:** [http://localhost:5173](http://localhost:5173) — landing at `/`, CRM at `/app`

`npm run dev` runs **`prisma generate`** and **`prisma migrate deploy`** before starting the servers, so the client and database stay in sync.

### Env files (so it “just works”)

Keep these next to the code (they are gitignored; your zip can still include them for your team):

| File | Purpose |
|------|--------|
| `server/.env` | Must include **`DATABASE_URL`** (Neon pooled URL is fine; add `pgbouncer=true&connection_limit=1` if you use that). Optional: `PORT=4000`, `JWT_SECRET`. |
| `client/.env` | **`VITE_API_URL=http://localhost:4000/api`** (same machine as above). |

If those two files are already filled in, **you do not need any other setup** for local dev.

### Only if `.env` is missing

```bash
copy server\.env.example server\.env
copy client\.env.example client\.env
```

Then paste your real `DATABASE_URL` and save. Client default already points at `http://localhost:4000/api`.

---

## Requirements

- **Node.js 18+** and **npm**
- A **PostgreSQL** database (e.g. [Neon](https://neon.tech) free tier)

---

## Useful extra commands

| Command | What it does |
|---------|----------------|
| `npm run db:deploy` | Apply DB migrations only (also runs at start of `npm run dev`) |
| `npm run dev -w lead-crm-server` | API only |
| `npm run dev -w lead-crm-client` | Vite only |
| `npm run build -w lead-crm-client` | Production build of the React app |
| `npm run prisma:studio -w lead-crm-server` | Open Prisma Studio |

---

## Project layout

| Path | Role |
|------|------|
| `server/` | Express API, Prisma, Joi, Winston |
| `client/` | React 18, Vite, Tailwind, React Query, RHF, Zod, Recharts |
| `api/public/leads.js` | Vercel serverless handler for the public landing form |

**Routes:** `/` = public landing, `/app` = CRM.

---

## API (short reference)

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/health` | OK check |
| GET | `/api/dashboard` | Stats + follow-up / urgent counts |
| GET | `/api/leads` | List (search, filters, sort, pagination) |
| POST | `/api/leads` | Create |
| GET/PATCH/DELETE | `/api/leads/:id` | Read / update / soft delete |
| POST | `/api/leads/:id/notes` | Add note |
| PATCH | `/api/leads/:id/status` | Status + log |
| POST | `/api/public/leads` | Landing ingest (`source` = WEBSITE) |

---

## Deploy on Vercel (landing + serverless ingest)

Root for the Vercel project is **`lead-crm`**. Set **`DATABASE_URL`** in Vercel. The full CRM still expects the **Express** API for `/api/leads` etc. unless you add more serverless routes.

---

## Security

Do not commit real `.env` files to a public repo. Rotate DB passwords if they leak.

---

## Windows: Prisma `EPERM` on generate

Stop `npm run dev`, then run `npm run prisma:generate -w lead-crm-server`.
