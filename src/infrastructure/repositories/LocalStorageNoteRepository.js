/**
 * @layer infrastructure/repositories
 *
 * LocalStorageNoteRepository — fulfils INoteRepository using window.localStorage.
 *
 * Rules:
 *  - Implements the domain interface; the domain knows nothing about localStorage.
 *  - Maps raw JSON ↔ domain entities.
 *  - Catches storage errors and re-throws as plain Error (no business logic here).
 *
 * Imports allowed: domain/, application/, third-party libs, process.env
 */

import { INoteRepository } from '../../domain/repositories/INoteRepository.js';
import { Note } from '../../domain/entities/Note.js';
import { NoteId } from '../../domain/value-objects/NoteId.js';

const STORAGE_KEY = 'vacio_sin_heredar__notes';

/**
 * @typedef {object} RawNoteRecord
 * @property {string} id
 * @property {string} content
 * @property {string} createdAt
 * @property {string} updatedAt
 */

export class LocalStorageNoteRepository extends INoteRepository {
  // ── Private helpers ───────────────────────────────────────────────────────

  /**
   * Load the raw store from localStorage.
   * @returns {Record<string, RawNoteRecord>}
   */
  #load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      console.error('[LocalStorageNoteRepository] Failed to parse storage:', err);
      return {};
    }
  }

  /**
   * Persist the raw store to localStorage.
   * @param {Record<string, RawNoteRecord>} store
   */
  #persist(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (err) {
      console.error('[LocalStorageNoteRepository] Failed to write storage:', err);
      throw new Error('Unable to persist note — storage may be full or blocked.');
    }
  }

  /**
   * Map a raw JSON record back to a Note entity.
   * @param {RawNoteRecord} record
   * @returns {Note}
   */
  #toEntity(record) {
    return Note.reconstitute({
      id: record.id,
      content: record.content,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  /**
   * Map a Note entity to a serialisable plain object.
   * @param {Note} note
   * @returns {RawNoteRecord}
   */
  #toRecord(note) {
    return {
      id: note.id.value,
      content: note.content.value,
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
    };
  }

  // ── INoteRepository implementation ───────────────────────────────────────

  /**
   * @override
   * @param {Note} note
   * @returns {Promise<void>}
   */
  async save(note) {
    const store = this.#load();
    store[note.id.value] = this.#toRecord(note);
    this.#persist(store);
  }

  /**
   * @override
   * @param {NoteId} id
   * @returns {Promise<Note|null>}
   */
  async findById(id) {
    const store = this.#load();
    const record = store[id.value];
    return record ? this.#toEntity(record) : null;
  }

  /**
   * @override
   * @returns {Promise<Note[]>}
   */
  async findAll() {
    const store = this.#load();
    return Object.values(store).map((record) => this.#toEntity(record));
  }

  /**
   * @override
   * @param {NoteId} id
   * @returns {Promise<void>}
   */
  async delete(id) {
    const store = this.#load();
    delete store[id.value];
    this.#persist(store);
  }
}
