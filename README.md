> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

# PixelFund AI

PixelFund AI is a pixel-art-themed stock trading simulation web app. It features specialist AI agents, realtime quote streaming, and virtual portfolio trading.

## Quickstart

### Recommended (Docker path)
```bash
cp .env.example .env
npm install
npm run dev:all
```

Open:
- Web app: `http://localhost:3000`
- API: `http://localhost:4000`

### Non-Docker path
Start local PostgreSQL + Redis first, then run:
```bash
npm install
npm run db:setup
npm run dev
```

## Current Status
### Working now
- Pixel office UI and a mobile-responsive experience
- Browser-isolated simulation accounts, with portfolio, watchlist, orders, and fill history scoped by `x-demo-user-id`
- Durable order lifecycle covering market, limit, stop, cancel, and fill, plus fail-closed live-data gating
- Full investment committee lifecycle, including outputs from specialists, debate, risk council, team lead, and manager
- Realtime websocket quote and lifecycle events
- System Console for API, database, Redis, and provider readiness
- Trade sizing hints, richer P&L analytics, and explainable recommendations
- Market-data cache fallback when providers are degraded
- Shared schema and domain packages
- CI workflow and test suite foundation

### Planned hardening
- Expanded true integration tests against live DB/Redis in CI
- Deeper observability and monitoring, plus deployment readiness
- Production auth provider and server-side user management
- Ongoing improvements to prevent docs-to-code drift

## Documentation Index
- [Product + Implementation Plan](docs/PRODUCT_IMPLEMENTATION_PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Setup](docs/SETUP.md)
- [API Contracts](docs/API_CONTRACTS.md)
- [Realtime Events](docs/REALTIME_EVENTS.md)
- [Product Spec (V1)](docs/PRODUCT_SPEC.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Roadmap](docs/ROADMAP.md)
- [Incident Runbook](docs/INCIDENT_RUNBOOK.md)
- [Data Provider Comparison](docs/DATA_PROVIDER_COMPARISON.md)
- [Why Not yfinance](docs/WHY_NOT_YFINANCE.md)
- [Changelog](docs/CHANGELOG.md)
- [Demo Script](docs/showcase/DEMO_SCRIPT.md)
- [Limitations & Next Steps](docs/showcase/LIMITATIONS_AND_NEXT_STEPS.md)
- [Performance Playbook](docs/showcase/PERFORMANCE.md)

## Canonical Paths
- Canonical frontend: `apps/web`
- Canonical backend: `apps/api`
- Canonical shared packages: `packages/*`

## Documentation Quality Standard
- Public API and websocket contracts must point to the shared schema source (`packages/schemas/src/index.ts`).
- Every roadmap phase must include explicit “Done Means” acceptance criteria.
- Setup docs must list exact commands and expected verification output.
- Docs must be updated in the same PR as behavior or interface changes.

## Validation Commands
```bash
npm run docs:check-links
npm run health:check
npm run typecheck
npm test
```

## Disclaimer
Educational simulation only. Not financial advice.

---

**📡 free trading signals — daily picks** → https://194-242-56-10.sslip.io/m/gh
