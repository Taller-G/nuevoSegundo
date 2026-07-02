/**
 * @layer domain/entities
 *
 * Note — the core aggregate root of the application.
 * Enforces all business invariants; no external imports.
 *
 * Imports: only from domain/
 */

import { NoteId } from '../value-objects/NoteId.js';
import { NoteContent } from '../value-objects/NoteContent.js';

export class Note {
  /** @type {NoteId} */
  #id;

  /** @type {NoteContent} */
  #content;

  /** @type {Date} */
  #createdAt;

  /** @type {Date} */
  #updatedAt;

  /**
   * @param {object} params
   * @param {NoteId}      params.id
   * @param {NoteContent} params.content
   * @param {Date}        params.createdAt
   * @param {Date}        params.updatedAt
   */
  constructor({ id, content, createdAt, updatedAt }) {
    if (!(id instanceof NoteId)) {
      throw new Error('Note requires a valid NoteId.');
    }
    if (!(content instanceof NoteContent)) {
      throw new Error('Note requires a valid NoteContent.');
    }
    if (!(createdAt instanceof Date) || isNaN(createdAt.getTime())) {
      throw new Error('Note requires a valid createdAt Date.');
    }
    if (!(updatedAt instanceof Date) || isNaN(updatedAt.getTime())) {
      throw new Error('Note requires a valid updatedAt Date.');
    }

    this.#id = id;
    this.#content = content;
    this.#createdAt = createdAt;
    this.#updatedAt = updatedAt;
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  /** @returns {NoteId} */
  get id() {
    return this.#id;
  }

  /** @returns {NoteContent} */
  get content() {
    return this.#content;
  }

  /** @returns {Date} */
  get createdAt() {
    return new Date(this.#createdAt.getTime()); // defensive copy
  }

  /** @returns {Date} */
  get updatedAt() {
    return new Date(this.#updatedAt.getTime()); // defensive copy
  }

  // ── Behaviour ─────────────────────────────────────────────────────────────

  /**
   * Return a new Note with updated content (immutable-style update).
   * The domain rule: content cannot be set to the same value — no-op updates
   * are rejected to avoid unnecessary persistence writes.
   *
   * @param {NoteContent} newContent
   * @returns {Note}
   */
  withUpdatedContent(newContent) {
    if (!(newContent instanceof NoteContent)) {
      throw new Error('withUpdatedContent requires a valid NoteContent.');
    }
    if (this.#content.equals(newContent)) {
      throw new Error('Note content is already identical — no update needed.');
    }
    return new Note({
      id: this.#id,
      content: newContent,
      createdAt: this.#createdAt,
      updatedAt: new Date(),
    });
  }

  /**
   * Identity-based equality.
   * @param {Note} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof Note)) return false;
    return this.#id.equals(other.#id);
  }

  // ── Static factories ──────────────────────────────────────────────────────

  /**
   * Create a brand-new Note from raw primitives.
   * @param {object} params
   * @param {string} params.content
   * @returns {Note}
   */
  static create({ content }) {
    const now = new Date();
    return new Note({
      id: NoteId.generate(),
      content: new NoteContent(content),
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Reconstitute a Note from a persistence snapshot (e.g., localStorage).
   * Does NOT generate a new id or reset timestamps.
   *
   * @param {object} params
   * @param {string} params.id
   * @param {string} params.content
   * @param {string} params.createdAt  - ISO 8601 string
   * @param {string} params.updatedAt  - ISO 8601 string
   * @returns {Note}
   */
  static reconstitute({ id, content, createdAt, updatedAt }) {
    return new Note({
      id: NoteId.fromString(id),
      content: new NoteContent(content),
      createdAt: new Date(createdAt),
      updatedAt: new Date(updatedAt),
    });
  }
}
