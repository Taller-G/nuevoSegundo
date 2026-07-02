# vacio sin heredar

A production-ready static web application built with **HTML & CSS** (enhanced with
vanilla JavaScript), following Clean Architecture principles so every concern lives
in exactly one well-defined layer.

---

## Table of Contents

1. [Project Description](#project-description)
2. [Tech Stack](#tech-stack)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [Clean Architecture Layers](#clean-architecture-layers)
6. [Scripts](#scripts)
7. [Linting & Formatting](#linting--formatting)
8. [Contributing](#contributing)

---

## Project Description

**vacio sin heredar** is a minimal, accessible static web application that
demonstrates how Clean Architecture can be applied to a front-end project
without any framework. The UI is a personal note-taking / thought-capture
tool — a blank canvas for ideas that inherit nothing from the past.

The application lets users:

- Create short notes / fragments of thought
- List all saved notes
- Delete a note
- Persist data locally (localStorage)

---

## Tech Stack

| Concern        | Technology                     |
|----------------|-------------------------------|
| Markup         | HTML5 (semantic)               |
| Styling        | CSS3 (custom properties, Grid) |
| Logic          | Vanilla JavaScript (ES2022)    |
| Persistence    | localStorage                   |
| Linting        | ESLint (flat config)           |
| Formatting     | Prettier                       |
| Dev server     | Any static file server         |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18 (only needed for linting/formatting tooling)
- Any modern browser

### Installation

```bash
# Clone or download the project, then:
npm install
```

### Running locally

```bash
# Option A — Node http-server (install once globally)
npx http-server . -p 3000 -o

# Option B — Python 3
python3 -m http.server 3000

# Option C — VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

Open your browser at `http://localhost:3000`.

### Linting

```bash
npm run lint        # check for lint errors
npm run lint:fix    # auto-fix lint errors
```

### Formatting

```bash
npm run format      # format all files with Prettier
npm run format:check # check formatting without writing
```

---

## Project Structure

```
vacio-sin-heredar/
├── index.html                        ← Application shell (interfaces layer)
├── src/
│   ├── domain/                       ← Business rules, entities, interfaces
│   │   ├── entities/
│   │   │   └── Note.js
│   │   ├── value-objects/
│   │   │   └── NoteId.js
│   │   ├── repositories/
│   │   │   └── INoteRepository.js
│   │   └── services/
│   │       └── NoteDomainService.js
│   ├── application/                  ← Use cases, DTOs, mappers
│   │   ├── dtos/
│   │   │   ├── CreateNoteDTO.js
│   │   │   └── NoteResponseDTO.js
│   │   ├── mappers/
│   │   │   └── NoteMapper.js
│   │   └── use-cases/
│   │       ├── CreateNoteUseCase.js
│   │       ├── ListNotesUseCase.js
│   │       └── DeleteNoteUseCase.js
│   ├── infrastructure/               ← localStorage repository implementation
│   │   └── repositories/
│   │       └── LocalStorageNoteRepository.js
│   └── interfaces/                   ← Controllers, UI entry point
│       ├── controllers/
│       │   └── NoteController.js
│       └── main.js
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── reset.css
│   │   └── components/
│   │       ├── note-card.css
│   │       └── form.css
│   └── fonts/                        ← (placeholder — add custom fonts here)
├── .eslintrc.json (flat: eslint.config.js)
├── .prettierrc
├── .gitignore
└── package.json
```

---

## Clean Architecture Layers

### `src/domain/` — The Core

> Zero dependencies on anything outside itself.

Contains the *what* and *why* of the business:

| Artefact | Description |
|---|---|
| `Note` entity | Identity + lifecycle — enforces its own invariants |
| `NoteId` value object | Immutable, equality-by-value wrapper around a UUID |
| `INoteRepository` interface | Contract that infrastructure must fulfil |
| `NoteDomainService` | Logic that spans more than one entity |

### `src/application/` — Orchestration

> Imports only from `domain/`. Never knows *how* things are persisted.

| Artefact | Description |
|---|---|
| `CreateNoteUseCase` | Validates input DTO, creates entity, persists via repository |
| `ListNotesUseCase` | Fetches all notes, maps to response DTOs |
| `DeleteNoteUseCase` | Finds note by id, removes it |
| `NoteResponseDTO` | Shape of data returned to the outside world |
| `NoteMapper` | Converts between domain entities and DTOs |

### `src/infrastructure/` — I/O Implementations

> Implements domain interfaces. Owns all I/O (localStorage here).

| Artefact | Description |
|---|---|
| `LocalStorageNoteRepository` | Fulfils `INoteRepository` using `window.localStorage` |

### `src/interfaces/` — Entry Points

> Thin adapters. Validate input → call use case → render output.

| Artefact | Description |
|---|---|
| `NoteController` | Handles DOM events, delegates to use cases |
| `main.js` | Wires up DI (repository → use cases → controller) and boots the app |

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/)
4. Open a Pull Request

---

*"vacio sin heredar" — a blank space that owns its own emptiness.*
