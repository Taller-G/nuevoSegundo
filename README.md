# vaciaso heredado

A production-ready static web application built with HTML and CSS, structured following Clean Architecture principles.

---

## Description

**vaciaso heredado** is a lightweight, dependency-free web application that demonstrates how Clean Architecture can be applied even to a pure HTML/CSS/vanilla-JS project. Business logic, data contracts, persistence, and UI presentation are all kept in strictly separated layers.

---

## Tech Stack

- **HTML5** — semantic markup and application entry points
- **CSS3** — custom properties, responsive layout, component styling
- **Vanilla JavaScript (ES Modules)** — no framework, no build step required

---

## Quick Start

```bash
# 1. Clone / open the project
cd vaciaso-heredado

# 2. Serve with any static file server, e.g.:
npx serve .
# or
python3 -m http.server 8080
# or just open index.html directly in a browser
```

Open `http://localhost:3000` (or whichever port your server uses) and the app is ready.

---

## Project Structure

```
vaciaso-heredado/
├── index.html                          # Application shell / entry point
├── src/
│   ├── domain/                         # Business rules — no outside dependencies
│   │   ├── entities/
│   │   │   └── Item.js                 # Core entity with identity & invariants
│   │   ├── value-objects/
│   │   │   └── ItemId.js               # Immutable identifier value object
│   │   │   └── ItemStatus.js           # Immutable status value object
│   │   ├── repositories/
│   │   │   └── IItemRepository.js      # Repository interface (contract only)
│   │   └── services/
│   │       └── ItemDomainService.js    # Domain logic that spans entities
│   │
│   ├── application/                    # Use cases — orchestrates domain
│   │   ├── dtos/
│   │   │   ├── CreateItemDto.js
│   │   │   └── ItemResponseDto.js
│   │   ├── mappers/
│   │   │   └── ItemMapper.js
│   │   └── use-cases/
│   │       ├── CreateItemUseCase.js
│   │       ├── GetAllItemsUseCase.js
│   │       ├── UpdateItemStatusUseCase.js
│   │       └── DeleteItemUseCase.js
│   │
│   ├── infrastructure/                 # I/O implementations
│   │   └── repositories/
│   │       └── LocalStorageItemRepository.js
│   │
│   └── interfaces/                     # UI controllers & entry points
│       ├── controllers/
│       │   └── ItemController.js
│       ├── components/
│       │   ├── ItemFormComponent.js
│       │   └── ItemListComponent.js
│       └── app.js                      # Composition root & bootstrap
│
├── assets/
│   ├── css/
│   │   ├── main.css                    # Global styles & CSS custom properties
│   │   ├── components/
│   │   │   ├── card.css
│   │   │   ├── button.css
│   │   │   ├── form.css
│   │   │   └── badge.css
│   │   └── layout/
│   │       ├── header.css
│   │       ├── sidebar.css
│   │       └── grid.css
│   └── icons/
│       └── (svg icons inlined in HTML)
├── .gitignore
├── .editorconfig
├── .stylelintrc.json
├── .eslintrc.json
└── README.md
```

---

## Clean Architecture Layers

### `src/domain/` — The Core
The heart of the application. Contains **Entities**, **Value Objects**, **Domain Services**, and **Repository Interfaces**. This layer has **zero external dependencies** — it imports nothing from outside itself. Business rules and invariants are enforced here.

### `src/application/` — Use Cases
Orchestrates domain objects to fulfil specific use cases. Each use case is a single class with an `execute(dto)` method. This layer knows *what* to do but not *how* (no I/O here). It imports only from `domain/`.

### `src/infrastructure/` — Adapters & I/O
Implements the interfaces defined in `domain/`. All real I/O lives here — `localStorage`, `fetch`, external APIs. This layer imports from `domain/` and `application/` but never from `interfaces/`.

### `src/interfaces/` — Entry Points
Translates external input (user events, URL changes) into use-case calls, and use-case output into DOM updates. Controllers are thin: validate → call use case → render. No business logic lives here.

---

## Dependency Rule

```
interfaces → application → domain
infrastructure → application → domain
domain imports NOTHING from outside itself
```

---

## Linting & Formatting

```bash
# Lint CSS
npx stylelint "assets/css/**/*.css"

# Lint JS
npx eslint "src/**/*.js"
```

---

## License

MIT
