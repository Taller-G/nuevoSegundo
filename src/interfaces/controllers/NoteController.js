/**
 * @layer interfaces/controllers
 *
 * NoteController — thin DOM adapter.
 *
 * Pattern:
 *   1. Listen for DOM events
 *   2. Extract + validate input (structural only, not business rules)
 *   3. Call the appropriate use case
 *   4. Render the DTO result into the DOM
 *
 * FORBIDDEN here: business logic, direct repository access, domain imports.
 * Imports allowed: application/ (use cases, DTOs), framework/browser types.
 */

import { CreateNoteUseCase } from '../../application/use-cases/CreateNoteUseCase.js'; // eslint-disable-line no-unused-vars
import { ListNotesUseCase } from '../../application/use-cases/ListNotesUseCase.js';   // eslint-disable-line no-unused-vars
import { DeleteNoteUseCase } from '../../application/use-cases/DeleteNoteUseCase.js'; // eslint-disable-line no-unused-vars
import { DuplicateNoteException } from '../../domain/exceptions/DomainException.js';  // only for error-type checking

/**
 * @typedef {object} NoteControllerDeps
 * @property {CreateNoteUseCase} createNoteUseCase
 * @property {ListNotesUseCase}  listNotesUseCase
 * @property {DeleteNoteUseCase} deleteNoteUseCase
 */

export class NoteController {
  /** @type {CreateNoteUseCase} */ #createNote;
  /** @type {ListNotesUseCase} */  #listNotes;
  /** @type {DeleteNoteUseCase} */ #deleteNote;

  /** @type {HTMLFormElement|null} */       #form = null;
  /** @type {HTMLTextAreaElement|null} */   #textarea = null;
  /** @type {HTMLElement|null} */           #noteList = null;
  /** @type {HTMLElement|null} */           #errorBanner = null;
  /** @type {HTMLElement|null} */           #emptyState = null;
  /** @type {HTMLElement|null} */           #charCount = null;

  /**
   * @param {NoteControllerDeps} deps
   */
  constructor({ createNoteUseCase, listNotesUseCase, deleteNoteUseCase }) {
    this.#createNote = createNoteUseCase;
    this.#listNotes = listNotesUseCase;
    this.#deleteNote = deleteNoteUseCase;
  }

  // ── Initialisation ────────────────────────────────────────────────────────

  /**
   * Wire the controller to the DOM. Call once after DOMContentLoaded.
   */
  init() {
    this.#form = document.querySelector('[data-form="note"]');
    this.#textarea = document.querySelector('[data-input="content"]');
    this.#noteList = document.querySelector('[data-list="notes"]');
    this.#errorBanner = document.querySelector('[data-region="error"]');
    this.#emptyState = document.querySelector('[data-region="empty"]');
    this.#charCount = document.querySelector('[data-region="char-count"]');

    if (!this.#form || !this.#textarea || !this.#noteList) {
      console.error('[NoteController] Required DOM elements are missing.');
      return;
    }

    this.#form.addEventListener('submit', (e) => this.#handleSubmit(e));
    this.#textarea.addEventListener('input', () => this.#updateCharCount());
    this.#noteList.addEventListener('click', (e) => this.#handleListClick(e));

    // Load initial data
    this.#renderNotes();
  }

  // ── Event handlers ────────────────────────────────────────────────────────

  /**
   * @param {SubmitEvent} event
   */
  async #handleSubmit(event) {
    event.preventDefault();
    this.#clearError();

    const content = this.#textarea?.value ?? '';

    if (!content.trim()) {
      this.#showError('Please write something before saving.');
      return;
    }

    try {
      await this.#createNote.execute({ content });
      this.#textarea.value = '';
      this.#updateCharCount();
      await this.#renderNotes();
    } catch (err) {
      if (err instanceof DuplicateNoteException) {
        this.#showError('This note already exists. Try writing something new.');
      } else {
        this.#showError(err.message ?? 'Something went wrong. Please try again.');
      }
    }
  }

  /**
   * Delegate delete clicks from the note list.
   * @param {MouseEvent} event
   */
  async #handleListClick(event) {
    const target = /** @type {HTMLElement} */ (event.target);
    const deleteBtn = target.closest('[data-action="delete"]');

    if (!deleteBtn) return;

    const id = deleteBtn.getAttribute('data-id');
    if (!id) return;

    this.#clearError();

    try {
      await this.#deleteNote.execute({ id });
      await this.#renderNotes();
    } catch (err) {
      this.#showError(err.message ?? 'Could not delete note.');
    }
  }

  // ── Rendering ─────────────────────────────────────────────────────────────

  async #renderNotes() {
    const notes = await this.#listNotes.execute();
    const list = this.#noteList;
    if (!list) return;

    list.innerHTML = '';

    if (notes.length === 0) {
      this.#emptyState?.removeAttribute('hidden');
      return;
    }

    this.#emptyState?.setAttribute('hidden', '');

    const fragment = document.createDocumentFragment();

    for (const note of notes) {
      fragment.appendChild(this.#buildNoteCard(note));
    }

    list.appendChild(fragment);
  }

  /**
   * Build a note card element from a NoteResponseDTO.
   * @param {import('../../application/dtos/NoteResponseDTO.js').NoteResponseDTO} note
   * @returns {HTMLElement}
   */
  #buildNoteCard(note) {
    const article = document.createElement('article');
    article.className = 'note-card';
    article.dataset.id = note.id;

    const date = new Date(note.createdAt);
    const formattedDate = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);

    article.innerHTML = `
      <div class="note-card__body">
        <p class="note-card__content">${this.#escapeHtml(note.content)}</p>
      </div>
      <footer class="note-card__footer">
        <time class="note-card__date" datetime="${note.createdAt}">${this.#escapeHtml(formattedDate)}</time>
        <button
          class="note-card__delete-btn"
          data-action="delete"
          data-id="${note.id}"
          aria-label="Delete note"
          title="Delete this note"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </footer>
    `.trim();

    return article;
  }

  // ── UI helpers ────────────────────────────────────────────────────────────

  #updateCharCount() {
    if (!this.#textarea || !this.#charCount) return;
    const len = this.#textarea.value.length;
    this.#charCount.textContent = `${len} / 2000`;
    this.#charCount.classList.toggle('char-count--warn', len > 1800);
    this.#charCount.classList.toggle('char-count--over', len > 2000);
  }

  /** @param {string} message */
  #showError(message) {
    if (!this.#errorBanner) return;
    this.#errorBanner.textContent = message;
    this.#errorBanner.removeAttribute('hidden');
    this.#errorBanner.setAttribute('role', 'alert');
  }

  #clearError() {
    if (!this.#errorBanner) return;
    this.#errorBanner.textContent = '';
    this.#errorBanner.setAttribute('hidden', '');
    this.#errorBanner.removeAttribute('role');
  }

  /**
   * Prevent XSS when injecting user content into innerHTML.
   * @param {string} str
   * @returns {string}
   */
  #escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;');
  }
}
