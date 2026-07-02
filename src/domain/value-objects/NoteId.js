/**
 * @layer domain/value-objects
 *
 * NoteId — immutable value object that wraps a string UUID.
 * Equality is determined by value, not by reference.
 *
 * Imports: NOTHING outside domain/
 */

export class NoteId {
  /** @type {string} */
  #value;

  /**
   * @param {string} value - A non-empty string (UUID recommended).
   */
  constructor(value) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error('NoteId must be a non-empty string.');
    }
    this.#value = value.trim();
    Object.freeze(this);
  }

  /** @returns {string} */
  get value() {
    return this.#value;
  }

  /**
   * Value-based equality.
   * @param {NoteId} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof NoteId)) return false;
    return this.#value === other.#value;
  }

  /** @returns {string} */
  toString() {
    return this.#value;
  }

  /**
   * Factory — generate a new random NoteId using the Web Crypto API.
   * @returns {NoteId}
   */
  static generate() {
    const uuid = crypto.randomUUID();
    return new NoteId(uuid);
  }

  /**
   * Factory — reconstruct a NoteId from a persisted string.
   * @param {string} raw
   * @returns {NoteId}
   */
  static fromString(raw) {
    return new NoteId(raw);
  }
}
