# DataKnit

Developer-first database platform for Postgres, authentication, APIs, storage, realtime and vector search.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Cloudflare deployment

This project is configured for Cloudflare Workers through OpenNext.

Use these Cloudflare build settings:

```bash
Build command: npm run cf:build
Deploy command: npm run cf:deploy
```

The plain `npm run build` command only creates the normal Next.js production build. For Cloudflare, `npm run cf:build` runs the Next.js build and then generates the `.open-next/worker.js` bundle used by `wrangler.jsonc`.

## Included surfaces

- Marketing homepage and pricing
- Responsive developer console
- PostgreSQL table browser with live filtering
- Authentication and user management
- Interactive API playground
- Object storage browser
- Realtime event stream and presence
- Serverless function management
- Product analytics and observability
- Team, audit log, and project settings
- Documentation, status, sign-in, and registration pages

The console includes project navigation, environment switching and a command palette available with `Cmd/Ctrl + K`.
