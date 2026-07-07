# BlockForge

BlockForge is a full-stack visual blockchain engine being built from scratch as a 30-hour hackathon portfolio project. The goal is to make blockchain concepts tangible through a clean simulator, API, wallet tools, mining controls, an explorer, and peer-to-peer network visualization.

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** React, Vite
- **Styling:** Tailwind CSS
- **Crypto:** Node.js built-in `crypto` module
- **P2P later:** `ws`
- **Storage:** in-memory now, designed for JSON persistence later
- **Blockchain libraries:** none
- **Database:** none for now

## Setup

```bash
cd blockforge
npm run install:all
npm run dev
```

Backend only:

```bash
npm run dev:backend
```

Frontend only:

```bash
npm run dev:frontend
```

Health check:

```bash
curl http://localhost:4000/api/health
```

## Project Structure

- `backend/` contains the Express API, route modules, placeholder blockchain domain modules, crypto helpers, wallet structure, P2P shell, storage adapters, and utilities.
- `frontend/` contains the Vite React app, API client, layout components, responsive pages, and Tailwind styling.

## 10-Part Roadmap

1. **Project Setup + Architecture** — monorepo, backend, frontend, scripts, route shells, placeholders.
2. **Core Blockchain Models** — blocks, transactions, hashing, validation, chain state.
3. **Wallet + Crypto** — key generation, addresses, signatures, balances.
4. **Mempool + Transactions** — pending transaction lifecycle and validation.
5. **Mining + Proof of Work** — difficulty, nonce search, rewards, mining UI.
6. **Explorer** — block, transaction, wallet, and chain visualization.
7. **P2P Network** — peer connections, message types, sync events.
8. **Persistence** — JSON storage adapter and reloadable chain state.
9. **Stats + Simulation UX** — metrics, charts, network activity, polished flows.
10. **Portfolio Polish** — docs, demo data, screenshots, deployment readiness.

## Current Status

**Part 1 complete:** the monorepo foundation, Express API shell, React/Vite/Tailwind frontend, clean scripts, and placeholder modules are in place. Blockchain logic has intentionally not been implemented yet.
