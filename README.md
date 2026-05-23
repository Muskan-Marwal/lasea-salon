# Lasea — Premium Salon (Mumbai)

Full-stack luxury landing + **online booking** + **email alerts** + **staff admin dashboard** (single salon).

## Repository layout

| Path | Description |
|------|-------------|
| `lasea/client/` | React (Vite) + Tailwind + Framer Motion + GSAP |
| `lasea/server/` | Express + MongoDB + email + admin API |

## Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- SMTP credentials for email (Gmail app password, SendGrid, etc.) — optional in dev

## 1. Backend

```bash
cd lasea/server
cp .env.example .env
# Edit .env — see variables below
npm install
npm run dev
```

API: `http://localhost:4000`

### Environment variables (`lasea/server/.env`)

| Variable | Required | Purpose |
|----------|----------|---------|
| `MONGODB_URI` | Yes | MongoDB connection |
| `CLIENT_ORIGIN` | Yes in prod | Frontend URL for CORS (e.g. `http://localhost:5173`) |
| `ADMIN_PASSWORD` | Yes for admin | Password for `/admin` login |
| `ADMIN_JWT_SECRET` | Yes for admin | Long random string (32+ chars) |
| `SMTP_HOST` | For email | e.g. `smtp.gmail.com` |
| `SMTP_PORT` | For email | Usually `587` |
| `SMTP_USER` | For email | SMTP username |
| `SMTP_PASS` | For email | SMTP password / app password |
| `SMTP_FROM` | For email | From address |
| `SALON_NOTIFY_EMAIL` | For email | Inbox that receives new booking alerts |
| `SALON_NAME` | Optional | Used in email subjects (default: Lasea) |

Bookings still save if email is not configured; the server logs a warning and skips mail.

### API routes

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/bookings/availability` | Open time slots |
| POST | `/api/bookings` | Create booking (+ emails if SMTP set) |
| POST | `/api/contact` | Contact form |
| POST | `/api/admin/login` | Body: `{ "password": "..." }` → JWT |
| GET | `/api/admin/bookings` | List bookings (Bearer token). Query: `date`, `status` |
| PATCH | `/api/admin/bookings/:id` | Body: `{ "status": "cancelled" \| "confirmed" }` |

## 2. Frontend

```bash
cd lasea/client
npm install
npm run dev
```

- Public site: **http://localhost:5173**
- **Staff admin:** **http://localhost:5173/admin** (password from `ADMIN_PASSWORD`)

Vite proxies `/api` to port 4000 in development.

## Admin dashboard

1. Open `/admin`
2. Sign in with `ADMIN_PASSWORD`
3. Filter by date and status (confirmed / cancelled / all)
4. **Cancel** frees the slot for new bookings; **Restore** marks confirmed again

Token is stored in `sessionStorage` for 7 days.

## Email on new booking

When SMTP is configured, each successful booking sends:

1. **Salon alert** → `SALON_NOTIFY_EMAIL`
2. **Guest confirmation** → customer’s email from the form

### Gmail example

1. Enable 2FA on Google account  
2. Create an [App Password](https://myaccount.google.com/apppasswords)  
3. In `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=you@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM=you@gmail.com
SALON_NOTIFY_EMAIL=owner@lasea.in
```

## Production hosting (sell to a client)

| Piece | Suggested host |
|-------|----------------|
| Database | MongoDB Atlas |
| API (`server/`) | Railway or Render |
| Website (`client/`) | Vercel or Netlify |

1. Deploy API with all `.env` variables.  
2. Build client with `VITE_API_URL=https://your-api.example.com`.  
3. Set `CLIENT_ORIGIN` to the live site URL (exact, with `https`).  
4. Give the salon owner: site URL + `/admin` + password (change from default).  

`client/vercel.json` and `client/public/_redirects` support SPA routing so `/admin` works after deploy.

## Brand note

Replace placeholder copy and images in `client/src/data/content.ts` before launch.
