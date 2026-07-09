# Wasel Delivery Platform

Three separate, linked apps sharing one backend:

- **customer-app** — place delivery orders, track the driver live on a map
- **driver-app** — accept orders, update live location, advance delivery status
- **admin-dashboard** — view all orders and users
- **api-server** — the shared Express + PostgreSQL backend that connects all three
- **packages/shared** — database schema, API types, and the API client used by all three frontends

They are "مترابطين ولكن منفصلين" (linked but separate): each app is its own
independent codebase/build/APK, but all three talk to the *same* api-server
and the *same* database, so an update from the driver shows up instantly for
the customer and the admin.

---

## 1. Install (once, at the project root)

```bash
pnpm install
```

This installs dependencies for every app in the workspace at once.

## 2. Set up the database

You need a PostgreSQL database somewhere reachable from your machine — free
options: [Neon](https://neon.tech), [Supabase](https://supabase.com),
[Railway](https://railway.app), or Replit's built-in Postgres if you deploy
the backend there.

```bash
cp apps/api-server/.env.example apps/api-server/.env
# now edit apps/api-server/.env and fill in:
#   DATABASE_URL=postgres://...
#   JWT_SECRET=<any long random string>
```

Push the schema (creates the `users` and `orders` tables):

```bash
pnpm db:push
```

Create the first admin account (phone `0000`, password `admin123` — change
it after your first login):

```bash
pnpm --filter @delivery/api-server seed
```

## 3. Run everything in development

Each of these runs in the foreground, so open a separate Termux session (or
use `tmux`) for each one you want running at the same time:

```bash
pnpm dev:api        # backend on http://localhost:4000
pnpm dev:customer    # http://localhost:5173
pnpm dev:driver      # http://localhost:5174 (Vite will pick the next free port)
pnpm dev:admin       # http://localhost:5175
```

To open these from your phone's browser while developing, use your
computer's LAN IP instead of `localhost` (e.g. `http://192.168.1.5:5173`),
and set each app's `VITE_API_URL` to your LAN IP too (see step 4).

## 4. Point each frontend at your backend

Each frontend needs to know where the api-server lives. Copy and edit the
`.env` in each app:

```bash
cp apps/customer-app/.env.example apps/customer-app/.env
cp apps/driver-app/.env.example apps/driver-app/.env
cp apps/admin-dashboard/.env.example apps/admin-dashboard/.env
# set VITE_API_URL in each to your deployed api-server URL,
# e.g. https://your-api.onrender.com
```

## 5. Deploy the backend permanently

Pick one:
- **Replit Deployments** (matches your existing workflow) — push `apps/api-server`
  as its own Repl, set the same env vars, deploy.
- **Railway / Render** — connect the repo, set root directory to
  `apps/api-server`, set env vars, it runs `pnpm start` (which uses `tsx`, no
  separate build step needed).

Once deployed, update the three `.env` files from step 4 with the real URL,
then rebuild each frontend (step 6).

## 6. Build each frontend for production

```bash
pnpm build:customer   # outputs apps/customer-app/dist
pnpm build:driver      # outputs apps/driver-app/dist
pnpm build:admin       # outputs apps/admin-dashboard/dist
```

Each `dist/` folder is a complete static site. You can host any of them as a
normal website (e.g. admin-dashboard is often easiest to just leave as a
website, since admins usually work from a desktop browser) — or wrap it into
an Android APK, next.

## 7. Turn a `dist/` folder into an Android APK (Capacitor)

Do this once per app you want as an APK (customer, driver, and/or admin).
Example for customer-app:

```bash
cd apps/customer-app
npm install -D @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Wasel Customer" "com.wasel.customer" --web-dir dist
npx cap add android
npx cap sync
```

This creates an `apps/customer-app/android/` folder — a real Android Studio
project. Building the actual APK from it needs Gradle + the Android SDK,
which is too heavy to run inside Termux. Use the GitHub Actions workflow
below instead: push this project to GitHub, and it will build the APK in the
cloud and let you download it — no Android Studio needed on your phone.

Repeat the same steps inside `apps/driver-app` and `apps/admin-dashboard`
(with different app names/ids, e.g. `com.wasel.driver`, `com.wasel.admin`).

### GitHub Actions: build the APK in the cloud

A ready-made workflow is included at
`.github/workflows/build-customer-apk.yml`. After you've run `npx cap add android`
inside `apps/customer-app` and pushed the repo to GitHub:

1. Go to the **Actions** tab of your GitHub repo.
2. Run the **"Build customer-app APK"** workflow manually (or push to `main`).
3. When it finishes, download the APK from the workflow's **Artifacts** section.

Copy `.github/workflows/build-customer-apk.yml` to
`build-driver-apk.yml` / `build-admin-apk.yml` and change the `apps/customer-app`
paths to `apps/driver-app` / `apps/admin-dashboard` to build APKs for those too.

---

## How the three apps stay "linked"

All three apps and the backend share one thing: `packages/shared`, which
defines the database tables, the API request/response shapes, and a small
API client with `setBaseUrl()` / `setToken()`. Every frontend calls
`setBaseUrl()` once on startup (see each app's `src/api.ts`) pointing at the
*same* deployed api-server URL — that shared URL + shared database is what
keeps the three apps in sync in real time (polling every 5–8 seconds).

## Default order flow

1. Customer creates an order (`pending`)
2. A driver accepts it (`accepted`) — it disappears from other drivers' available list
3. Driver marks picked up (`picked_up`), then in transit (`in_transit`)
4. Driver marks delivered (`delivered`) — done
5. While `accepted`/`picked_up`/`in_transit`, the driver app sends live GPS
   location every few seconds, which the customer app's tracking map polls
   and displays.
