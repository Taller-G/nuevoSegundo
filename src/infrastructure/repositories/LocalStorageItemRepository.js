/**
 * @layer infrastructure
 * @description Implements IItemRepository using the browser's localStorage API.
 *
 * Maps raw JSON records ↔ domain entities via Item.reconstitute().
 * All I/O and serialisation concerns live here — nothing leaks to application or domain.
 */

import { IItemRepository } from '../../domain/repositories/IItemRepository.js';
import { Item } from '../../domain/entities/Item.js';

const STORAGE_KEY = 'vaciaso_heredado__items';

export class LocalStorageItemRepository extends IItemRepository {
  // ── Private helpers ────────────────────────────────────────────────────────

  /**
   * Read the full items map from localStorage.
   * @returns {Record<string, object>}
   */
  #readStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      // Corrupt data — start fresh.
      return {};
    }
  }

  /**
   * Persist the full items map to localStorage.
   * @param {Record<string, object>} store
   */
  #writeStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (err) {
      throw new Error(`LocalStorageItemRepository: failed to persist data. ${err.message}`);
    }
  }

  /**
   * Serialise a domain entity to a plain JS object for JSON storage.
   * @param {Item} item
   * @returns {object}
   */
  #serialise(item) {
    return {
      id: item.id.value,
      title: item.title,
      description: item.description,
      status: item.status.value,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    };
  }

  // ── IItemRepository implementation ─────────────────────────────────────────

  /**
   * @param {Item} item
   * @returns {Promise<void>}
   */
  async save(item) {
    const store = this.#readStore();
    store[item.id.value] = this.#serialise(item);
    this.#writeStore(store);
  }

  /**
   * @param {string} id
   * @returns {Promise<Item | null>}
   */
  async findById(id) {
    const store = this.#readStore();
    const raw = store[id];
    if (!raw) return null;
    return Item.reconstitute(raw);
  }

  /**
   * @returns {Promise<Item[]>}
   */
  async findAll() {
    const store = this.#readStore();
    return Object.values(store).map((raw) => Item.reconstitute(raw));
  }

  /**
   * @param {string} id
   * @returns {Promise<void>}
   */
  async deleteById(id) {
    const store = this.#readStore();
    delete store[id];
    this.#writeStore(store);
  }
}
