/**
 * @layer interfaces
 *
 * main.js — application entry point.
 *
 * Responsibilities:
 *  1. Compose the dependency graph (DI root / composition root)
 *  2. Hand control to the NoteController
 *
 * This is the ONLY place where infrastructure implementations are
 * instantiated and injected. No business logic lives here.
 *
 * Imports allowed: application/ and infrastructure/ (for wiring only).
 */

import { LocalStorageNoteRepository } from '../infrastructure/repositories/LocalStorageNoteRepository.js';
import { CreateNoteUseCase } from '../application/use-cases/CreateNoteUseCase.js';
import { ListNotesUseCase } from '../application/use-cases/ListNotesUseCase.js';
import { DeleteNoteUseCase } from '../application/use-cases/DeleteNoteUseCase.js';
import { NoteController } from './controllers/NoteController.js';

// ── Composition Root ──────────────────────────────────────────────────────────
// Wire the dependency graph: infrastructure → use cases → controller.
// The order matters; inner layers are created first.

const noteRepository = new LocalStorageNoteRepository();

const createNoteUseCase = new CreateNoteUseCase(noteRepository);
const listNotesUseCase = new ListNotesUseCase(noteRepository);
const deleteNoteUseCase = new DeleteNoteUseCase(noteRepository);

const noteController = new NoteController({
  createNoteUseCase,
  listNotesUseCase,
  deleteNoteUseCase,
});

// ── Boot ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  noteController.init();
});
