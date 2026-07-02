/**
 * @layer domain/value-objects
 *
 * NoteContent — immutable value object that wraps the text body of a Note.
 * Enforces length constraints and trims whitespace.
 *
 * Imports: NOTHING outside domain/
 */

export const NOTE_CONTENT_MAX_LENGTH = 2000;
export const NOTE_CONTENT_MIN_LENGTH = 1;

export class NoteContent {
  /** @type {string} */
  #value;

  /**
   * @param {string} value
   */
  constructor(value) {
    if (typeof value !== 'string') {
      throw new Error('NoteContent must be a string.');
    }

    const trimmed = value.trim();

    if (trimmed.length < NOTE_CONTENT_MIN_LENGTH) {
      throw new Error(
        `NoteContent must be at least ${NOTE_CONTENT_MIN_LENGTH} character(s).`
      );
    }

    if (trimmed.length > NOTE_CONTENT_MAX_LENGTH) {
      throw new Error(
        `NoteContent must not exceed ${NOTE_CONTENT_MAX_LENGTH} characters.`
      );
    }

    this.#value = trimmed;
    Object.freeze(this);
  }

  /** @returns {string} */
  get value() {
    return this.#value;
  }

  /** @returns {number} */
  get length() {
    return this.#value.length;
  }

  /**
   * @param {NoteContent} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof NoteContent)) return false;
    return this.#value === other.#value;
  }

  /** @returns {string} */
  toString() {
    return this.#value;
  }
}
