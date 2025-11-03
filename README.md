# Horse Racing Project – Vue 3 + TypeScript + Vuex

## Overview
Interactive horse racing simulation built with **Vue 3**, **TypeScript**, and **Vuex 4**.  
Includes animated races, dynamic results tracking, and full testing setup with **Vitest** and **Cypress**.

## Features
- 20 horses with unique colors and randomized conditions (1–100)
- 6-round race program (1200–2200 m)
- 10 random horses selected per round
- Sequential race flow (each round runs after the previous one)
- Animated horse movement
- Results panel updates after each round
- Centralized state management (Vuex)
- Unit and E2E test coverage (Vitest + Cypress)


## Project Structure
```
src/
 ├─ components/      → UI components
 ├─ store/           → Vuex logic (actions, mutations, getters, state, utils)
 ├─ types/           → TypeScript types (race.ts)
 ├─ App.vue          → Main layout and orchestration
 ├─ main.ts          → App entry
 └─ style.css        → Base styles
tests/
 └─ unit/            → Vitest unit tests
cypress/
 └─ e2e/             → Cypress end-to-end test
```

---

## Setup
```bash
npm install
npm run dev
```
Open the shown localhost URL (usually **http://localhost:5173** or **http://localhost:5174**).

---

## Testing
**Unit Tests**
```bash
npm run test:unit
```

**End-to-End Tests**
```bash
npm run test:e2e
```

---

## Tech Stack
- Vue 3
- TypeScript
- Vuex 4
- Vite
- Vitest + Vue Test Utils
- Cypress
