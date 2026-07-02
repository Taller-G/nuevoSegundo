/**
 * @layer domain
 * @description Value Object — represents the lifecycle status of an Item.
 *
 * Allowed statuses are defined as static constants.
 * Immutable — equality by value.
 */

const ALLOWED_STATUSES = Object.freeze(['pending', 'in-progress', 'done']);

export class ItemStatus {
  /** @type {string} */
  #value;

  /**
   * @param {string} value - One of the allowed status strings.
   * @throws {Error} If the value is not an allowed status.
   */
  constructor(value) {
    if (!ALLOWED_STATUSES.includes(value)) {
      throw new Error(
        `ItemStatus "${value}" is not valid. Allowed: ${ALLOWED_STATUSES.join(', ')}.`,
      );
    }
    this.#value = value;
    Object.freeze(this);
  }

  /** @returns {string} */
  get value() {
    return this.#value;
  }

  // ── Factory methods ────────────────────────────────────────────────────────

  /** @returns {ItemStatus} */
  static pending() {
    return new ItemStatus('pending');
  }

  /** @returns {ItemStatus} */
  static inProgress() {
    return new ItemStatus('in-progress');
  }

  /** @returns {ItemStatus} */
  static done() {
    return new ItemStatus('done');
  }

  /**
   * Reconstruct from a persisted string.
   * @param {string} raw
   * @returns {ItemStatus}
   */
  static fromString(raw) {
    return new ItemStatus(raw);
  }

  /** @returns {string[]} */
  static allowedValues() {
    return [...ALLOWED_STATUSES];
  }

  // ── Predicates ─────────────────────────────────────────────────────────────

  isPending() {
    return this.#value === 'pending';
  }

  isInProgress() {
    return this.#value === 'in-progress';
  }

  isDone() {
    return this.#value === 'done';
  }

  /**
   * Value-based equality.
   * @param {ItemStatus} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof ItemStatus)) return false;
    return this.#value === other.value;
  }

  toString() {
    return this.#value;
  }
}
