/**
 * @layer domain
 * @description Entity — represents a single tracked item in the system.
 *
 * Enforces its own invariants in the constructor.
 * Identity is determined by ItemId.
 * Imports only from domain/.
 */

import { ItemId } from '../value-objects/ItemId.js';
import { ItemStatus } from '../value-objects/ItemStatus.js';

export class Item {
  /** @type {ItemId} */
  #id;

  /** @type {string} */
  #title;

  /** @type {string} */
  #description;

  /** @type {ItemStatus} */
  #status;

  /** @type {Date} */
  #createdAt;

  /** @type {Date} */
  #updatedAt;

  /**
   * @param {object} props
   * @param {ItemId}     props.id
   * @param {string}     props.title
   * @param {string}     props.description
   * @param {ItemStatus} props.status
   * @param {Date}       props.createdAt
   * @param {Date}       props.updatedAt
   */
  constructor({ id, title, description, status, createdAt, updatedAt }) {
    Item.#assertValidTitle(title);
    Item.#assertValidDescription(description);

    if (!(id instanceof ItemId)) {
      throw new Error('Item id must be an instance of ItemId.');
    }
    if (!(status instanceof ItemStatus)) {
      throw new Error('Item status must be an instance of ItemStatus.');
    }
    if (!(createdAt instanceof Date) || isNaN(createdAt)) {
      throw new Error('Item createdAt must be a valid Date.');
    }
    if (!(updatedAt instanceof Date) || isNaN(updatedAt)) {
      throw new Error('Item updatedAt must be a valid Date.');
    }

    this.#id = id;
    this.#title = title.trim();
    this.#description = description.trim();
    this.#status = status;
    this.#createdAt = createdAt;
    this.#updatedAt = updatedAt;
  }

  // ── Factories ──────────────────────────────────────────────────────────────

  /**
   * Create a brand-new Item with a generated id and default pending status.
   * @param {object} props
   * @param {string} props.title
   * @param {string} props.description
   * @returns {Item}
   */
  static create({ title, description }) {
    const now = new Date();
    return new Item({
      id: ItemId.generate(),
      title,
      description,
      status: ItemStatus.pending(),
      createdAt: now,
      updatedAt: now,
    });
  }

  /**
   * Reconstitute an Item from raw persisted data.
   * @param {object} raw
   * @returns {Item}
   */
  static reconstitute(raw) {
    return new Item({
      id: ItemId.fromString(raw.id),
      title: raw.title,
      description: raw.description,
      status: ItemStatus.fromString(raw.status),
      createdAt: new Date(raw.createdAt),
      updatedAt: new Date(raw.updatedAt),
    });
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  get id() { return this.#id; }
  get title() { return this.#title; }
  get description() { return this.#description; }
  get status() { return this.#status; }
  get createdAt() { return this.#createdAt; }
  get updatedAt() { return this.#updatedAt; }

  // ── Mutators (return new instance — immutable-style) ──────────────────────

  /**
   * Change the title of this item.
   * @param {string} newTitle
   * @returns {Item}
   */
  withTitle(newTitle) {
    Item.#assertValidTitle(newTitle);
    return new Item({
      id: this.#id,
      title: newTitle,
      description: this.#description,
      status: this.#status,
      createdAt: this.#createdAt,
      updatedAt: new Date(),
    });
  }

  /**
   * Transition this item to a new status.
   * @param {ItemStatus} newStatus
   * @returns {Item}
   */
  withStatus(newStatus) {
    if (!(newStatus instanceof ItemStatus)) {
      throw new Error('newStatus must be an instance of ItemStatus.');
    }
    return new Item({
      id: this.#id,
      title: this.#title,
      description: this.#description,
      status: newStatus,
      createdAt: this.#createdAt,
      updatedAt: new Date(),
    });
  }

  // ── Identity ───────────────────────────────────────────────────────────────

  /**
   * Entity equality is by id.
   * @param {Item} other
   * @returns {boolean}
   */
  equals(other) {
    if (!(other instanceof Item)) return false;
    return this.#id.equals(other.id);
  }

  // ── Private guards ─────────────────────────────────────────────────────────

  static #assertValidTitle(title) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new Error('Item title must be a non-empty string.');
    }
    if (title.trim().length > 120) {
      throw new Error('Item title must not exceed 120 characters.');
    }
  }

  static #assertValidDescription(description) {
    if (typeof description !== 'string') {
      throw new Error('Item description must be a string.');
    }
    if (description.length > 500) {
      throw new Error('Item description must not exceed 500 characters.');
    }
  }
}
