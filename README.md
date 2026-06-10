# Full-Stack Interview — Product Catalog

A monorepo containing a **React + MUI** frontend and a **NestJS** backend, scaffolded with pnpm workspaces.

---

## My Solution

### How to Run

> **Note:** Node.js **22** is required — the toolchain (Vitest 4 / Vite 8) uses APIs not available in Node 18 despite what the prerequisites below say.

```bash
# If using nvm
nvm use 22

pnpm install
pnpm dev    # frontend :5173, backend :3000/api
pnpm test
```

### What I Built

All core requirements plus all four extension tasks:

- **`GET /api/products`** — returns all products, supports `?type=` and `?search=` query params
- **`GET /api/products/types`** — returns the distinct product type list for the filter UI
- **`POST /api/wishlist`** — adds a product; `404` if unknown, `409` if already present
- **`GET /api/wishlist`** — returns hydrated wishlist items
- **`DELETE /api/wishlist/:id`** — removes an item; `404` if not present
- **Catalog page** — responsive product grid with type filter chips, debounced search, loading skeletons, and error alerts
- **Wishlist page** (`/wishlist`) — separate route via React Router; AppBar shows a live count badge
- **Duplicate prevention** — `409 Conflict` with a user-visible error message in the UI

### Key Decisions

- **In-memory wishlist as a `Map<id, Product>`** — fits the brief; no persistence needed.
- **`class-validator` + global `ValidationPipe`** on the backend for clean DTO validation.
- **Typed `apiFetch` client** on the frontend — single place for base URL, `Content-Type`, and error surfacing; no third-party data-fetching library.
- **Debounced search** (300 ms) to avoid a request on every keystroke.
- **React Router** for the wishlist page — cleaner separation than a drawer and matches the brief's "separate view" wording.

### AI Usage

I used **Claude Code** (Anthropic) as a pair-programming assistant. I directed the
architecture and reviewed/adapted every change; the AI accelerated boilerplate and
test scaffolding. The prompts below are the key ones that shaped the solution:

1. **Plan first** — _"Read the README task and the existing scaffold, then plan a
   production-ready solution before writing any code. Call out the API endpoints,
   module structure, and which extension tasks are worth doing."_

2. **Backend — products** — _"Add a NestJS `products` module that serves
   `products.json`. Expose `GET /api/products` with optional `?type=` and `?search=`
   query filtering done in the service, plus `GET /api/products/types` for the filter
   UI. Type everything with a shared `Product` model and add Vitest unit tests for the
   filtering logic."_

3. **Backend — wishlist** — _"Add an in-memory `wishlist` module. `POST /api/wishlist`
   should validate the body with a DTO + global ValidationPipe, return `404` when the
   product doesn't exist and `409` when it's already on the list. Add `GET /api/wishlist`
   (hydrated products) and `DELETE /api/wishlist/:id` returning `204`. Cover the
   add/duplicate/not-found/remove paths with tests."_

4. **Frontend — data layer** — _"Build a typed `apiFetch` client that centralises the
   base URL and surfaces non-2xx responses as errors. Add thin `products` and `wishlist`
   API modules and hooks. No third-party data-fetching library."_

5. **Frontend — UI** — _"Build the catalog with a responsive MUI product grid, type
   filter, debounced search, loading skeletons, and error alerts. Add an Add/Remove
   wishlist button, a separate `/wishlist` route via React Router, and a live count
   badge in the AppBar. Show the `409` duplicate error to the user."_

6. **Quality gate** — _"Run lint, format:check, test, and build across the workspace and
   fix anything that fails until all are green."_

> The full, verbatim session is in the Claude Code transcript.

---

## Getting Started

### Prerequisites

- **Node.js** >= 22 (see note above)
- **pnpm** >= 9 (`corepack enable` to activate)

### Install & Run

```bash
# Install all dependencies
pnpm install

# Start both frontend and backend in dev mode
pnpm dev

# Run all tests
pnpm test
```

| App      | URL                       |
| -------- | ------------------------- |
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:3000/api |

---

## The Challenge

You have **1 hour** to build a product catalog with wishlist functionality. We are not expecting a complete product, so you do not need to complete everything. We are however looking for **production-ready code**

The backend serves product data from a JSON file, and the frontend displays it. Your job is to build out both sides.

### What's Already Built

- **Backend**: A single `GET /api/store-name` route that returns `{ "name": "The Tech Library" }`. CORS is configured for the frontend origin.
- **Frontend**: Fetches the store name on mount and displays it in a Material-UI `AppBar`. A placeholder area below reads _"Product Library will go here"_.
- **Data**: `apps/backend/src/data/products.json` contains 10 mock products with `id`, `name`, `type`, and `price` fields.
- **Tests**: Passing unit tests for the existing store-name endpoint and App component.

---

### What Are We Expecting?

We're looking for **production-ready code**, not a finished product. If time runs out before you complete every feature, that's perfectly fine — we'd much rather see well-structured, thoughtful code for fewer features than rushed code that ticks every box. Your solution must be something you would feel comfortable opening as a real pull request within an engineering team.

In practice, that means:

- **Clean, readable code** — clear naming, small focused functions/components, and consistent style.
- **Proper error handling** — don't let things fail silently; surface meaningful feedback.
- **Sensible project structure** — organise files and modules in a way that scales.
- **Type safety** — leverage TypeScript the way it's intended.
- **Testing** — write tests that give you confidence the code works, not just coverage for the sake of it.
- **Good API design** — appropriate status codes, validation, and predictable behaviour.
- **Passes technical validation** - your solution should successfully build/run and pass all basic technical validation checks (e.g. linting, formatting, tests)

Think of it as: _"If this were going into a real codebase, would I be happy to open a PR with this?"_

---

### Core Requirements

Build a UI that displays the product catalog and allows users to add items to a wishlist. The wishlist can be managed in-memory on the backend. You will need to add appropriate API endpoints to support this functionality. The product list can be filtered by type, and each product should have an "Add to Wishlist" button. You are able to design the UI as you see fit, but it should be clear and user-friendly.

You can add any additional packages or tools you think are necessary to complete the task. Focus on writing clean, maintainable code and demonstrating your understanding of full-stack development principles.

---

### Extension Tasks

_If you finish the core requirements early, pick from these:_

1. **Wishlist page** — Add endpoints and a separate view that displays all wishlisted items.
2. **Remove from wishlist** — Allow items to be removed from the wishlist.
3. **Search** — Allow the product list to be filtered by a search term.
4. **Duplicate prevention** — Return an appropriate error if a product is already in the wishlist.

---

## Can I Use AI?

Yes, you can use AI tools to assist you! However, we want to see your understanding and problem-solving skills. If you use AI-generated code, please make sure to:

- Understand the code you're using and be able to explain it.
- Modify and adapt it to fit the requirements of the challenge.
- Document any AI assistance in your README, including **ALL** prompts you used.

---

## Submission

Please submit your completed code as a GitHub repository link. Include a README with:

- Instructions to run the project.
- Any assumptions or decisions you made.
- If you used AI, a brief note on how you used it.
- Any additional features you implemented beyond the core requirements.

---

## Project Structure

```
├── apps/
│   ├── backend/          # NestJS API
│   │   └── src/
│   │       ├── data/products.json   # Product data (10 items)
│   │       ├── app.controller.ts    # Existing: GET /api/store-name
│   │       ├── app.service.ts
│   │       └── *.spec.ts            # Vitest unit tests
│   └── frontend/         # React + Vite + MUI
│       └── src/
│           ├── App.tsx              # Main component with AppBar
│           └── App.test.tsx         # Vitest + Testing Library tests
├── tsconfig.base.json    # Shared strict TypeScript config
└── pnpm-workspace.yaml
```

## Scripts

| Script        | Description                           |
| ------------- | ------------------------------------- |
| `pnpm dev`    | Start frontend & backend concurrently |
| `pnpm test`   | Run all workspace tests               |
| `pnpm build`  | Build all workspaces                  |
| `pnpm lint`   | Lint all workspaces                   |
| `pnpm format` | Format code with Prettier             |
