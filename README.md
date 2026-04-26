# Neon Jackpot Slots

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mzmaria1408sj/neon-jackpot-simulated-slot-experience)

A production-ready full-stack application boilerplate built on Cloudflare Workers. Features a modern React frontend with Tailwind CSS and shadcn/ui, Convex for realtime backend with authentication (email/password/OTP, anonymous), file storage, and secure API routes powered by Hono.

## Features

- **Full-Stack Architecture**: Cloudflare Workers (API) + React (Frontend) + Convex (Backend/Database/Storage/Auth)
- **Authentication**: Email/password with OTP verification, password reset, anonymous sign-in
- **File Management**: Secure file upload/download/delete with user-specific storage
- **Modern UI**: shadcn/ui components, Tailwind CSS, dark mode, responsive design
- **Realtime**: Convex subscriptions for live data syncing
- **Type-Safe**: End-to-end TypeScript with generated types
- **Production-Ready**: Error handling, logging, CORS, health checks
- **Development Tools**: Hot reload, Convex dev server, Vite bundling
- **Deployment**: One-command deploy to Cloudflare Workers/Pages

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query
- **Backend**: Cloudflare Workers, Hono, Convex (Database, Auth, Storage)
- **Auth**: Convex Auth with custom email OTP (Andromo SMTP)
- **UI/UX**: Lucide icons, Framer Motion, Sonner toasts
- **Dev Tools**: Bun, ESLint, TypeScript, Wrangler

## Prerequisites

- [Bun](https://bun.sh/) (package manager)
- [Cloudflare Account](https://dash.cloudflare.com/) with Workers enabled
- [Convex Account](https://dashboard.convex.dev/) (free tier available)
- Environment variables (see `.env.example`)

## Quick Start

1. **Clone and Install**
   ```bash
   git clone <your-repo>
   cd neon-jackpot-slots-doylzl7-y0dfijqj6yvo5
   bun install
   ```

2. **Set Environment Variables**
   Copy `.env.example` to `.env` and fill in:
   ```
   VITE_CONVEX_URL=https://your-deployment.convex.site
   ANDROMO_SMTP_URL=https://your-smtp.andromo.com
   ANDROMO_SMTP_API_KEY=your-api-key
   ```

3. **Deploy Backend (Convex)**
   ```bash
   bun run backend:deploy
   ```
   - Copy the generated `VITE_CONVEX_URL` to your `.env`

4. **Development**
   ```bash
   bun dev
   ```
   - Frontend: http://localhost:3000
   - Backend: Auto-syncs via Convex dev server

## Development

- **Hot Reload**: Frontend auto-reloads with Vite. Backend with `npx convex dev`.
- **Add API Routes**: Edit `worker/userRoutes.ts` (Hono app).
- **Convex Functions**: Add queries/mutations in `convex/` folder. Run `npx convex dev --once` to sync schema.
- **UI Components**: Use shadcn/ui from `@/components/ui/*`. Add new ones via `npx shadcn-ui@latest add <component>`.
- **Linting**: `bun lint`
- **Type Generation**: `bun cf-typegen` (Cloudflare Workers types)

### Scripts
| Script | Description |
|--------|-------------|
| `bun dev` | Start dev server (frontend + backend) |
| `bun build` | Build for production |
| `bun preview` | Local preview of production build |
| `bun lint` | Run ESLint |

## Deployment

Deploy to Cloudflare with one command:

```bash
bun run deploy
```

This runs:
1. `bun run backend:deploy` (Convex)
2. `vite build` (Frontend)
3. `wrangler deploy` (Workers + Assets)

### Manual Deployment Steps

1. **Backend (Convex)**:
   ```bash
   bun run backend:deploy
   ```
   Update `VITE_CONVEX_URL` in your Workers env.

2. **Frontend + Workers**:
   - Bind Convex URL in Cloudflare dashboard: Workers > Settings > Variables > `VITE_CONVEX_URL`
   - ```bash
     bun build
     wrangler deploy
     ```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mzmaria1408sj/neon-jackpot-simulated-slot-experience)

**Custom Domain**: Configure in Cloudflare Pages/Workers dashboard.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_CONVEX_URL` | Convex deployment URL | Frontend |
| `ANDROMO_SMTP_URL` | SMTP service base URL | Backend (Auth) |
| `ANDROMO_SMTP_API_KEY` | SMTP API key | Backend (Auth) |

## Project Structure

```
├── convex/          # Backend: Schema, auth, files, queries/mutations
├── src/             # Frontend: React components, pages, hooks
├── worker/          # API: Hono routes, Cloudflare Workers
├── shared/          # Shared TypeScript utils
└── public/          # Static assets
```

## Customization

- **Sidebar**: Edit `src/components/app-sidebar.tsx`
- **Home Page**: Rewrite `src/pages/HomePage.tsx`
- **Auth**: Extend `convex/auth.ts`
- **Files**: Use `convex/files.ts` queries/mutations
- **Styles**: `src/index.css` + Tailwind config

## Troubleshooting

- **Auth Emails Not Sending**: Check SMTP env vars and Convex logs.
- **CORS Issues**: Routes auto-handle `/api/*`.
- **Types Outdated**: Run `npx convex dev --once` and `bun cf-typegen`.
- **Bun Issues**: Ensure Bun >=1.0: `bun --version`

## Contributing

1. Fork the repo
2. Create feature branch: `bun dev`
3. Commit changes: `git commit -m 'feat: ...'`
4. Push and PR

## License

MIT License. See [LICENSE](LICENSE) for details.

---

Built with ❤️ using Cloudflare Workers, Convex, and modern web standards.