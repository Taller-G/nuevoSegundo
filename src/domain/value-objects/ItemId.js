/**
 * @layer domain
 * @description Value Object — immutable unique identifier for an Item.
 *
 * Equality is determined by value, not reference.
 * Imports: nothing outside domain.
 */

export class ItemId {
  /** @type {string} */
  #value;

  /**
   * @param {string} value - A non-empty string identifier.
   * @throws {Error} If the value is not a non-empty string.
   */
  constructor(value) {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error('ItemId must be a non-empty string.');
    }
    this.#value = value.trim();
    Object.freeze(this);
  }

  /** @returns {string} */
  get value() {
    return this.#value;
  }

  /**
   * Generate a new unique ItemId using the browser's crypto API.
   * @returns {ItemId}
   */
  static generate() {
    const uuid = crypto.randomUUID();
    return new ItemId(uuid);
  }

  /**
   * Reconstruct an ItemId from a persisted string.
   * @param {string} raw
   * @returns {ItemId}
   */
  static fromString(raw) {
    return new ItemId(raw);
  }

  /**
   * Value-based equality.
   * @param {ItemId} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof ItemId)) return false;
    return this.#value === other.value;
  }

  toString() {
    return this.#value;
  }
}
