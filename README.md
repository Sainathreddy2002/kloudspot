# Kloudspot Crowd Management System

Frontend for the Kloudspot UI Engineer take-home: login, live occupancy overview, demographics, and crowd entry/exit records.

## Stack

- React + TypeScript (Vite)
- Axios
- TanStack Query (React Query)
- Zustand (auth, UI site selection, live Socket.IO state)
- Socket.IO client (`alert`, `live_occupancy`)
- dayjs (site timezone ranges + display)
- Recharts
- React Router

## Setup

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` if needed. Defaults point at:

`https://hiring-dev.internal.kloudspot.com`

## Scripts

- `npm run dev` — local Vite server (proxies `/api` and `/socket.io`)
- `npm run build` — production build
- `npm run preview` — preview production build

## Deploy

Static hosting on **Vercel** (recommended), Netlify, or similar. SPA rewrite is configured in `vercel.json`.
