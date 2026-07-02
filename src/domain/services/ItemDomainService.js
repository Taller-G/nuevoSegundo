/**
 * @layer domain
 * @description Domain Service — logic that spans multiple entities or
 * doesn't naturally belong to a single Item.
 *
 * Receives its dependencies via constructor (no hidden state).
 * Imports only from domain/.
 */

import { ItemStatus } from '../value-objects/ItemStatus.js';

export class ItemDomainService {
  /**
   * Determine whether a given status transition is allowed.
   *
   * Allowed transitions:
   *   pending    → in-progress
   *   in-progress → done
   *   in-progress → pending  (revert)
   *   done        → pending  (re-open)
   *
   * @param {ItemStatus} current
   * @param {ItemStatus} next
   * @returns {boolean}
   */
  isTransitionAllowed(current, next) {
    if (!(current instanceof ItemStatus) || !(next instanceof ItemStatus)) {
      throw new Error('Both current and next must be ItemStatus instances.');
    }

    if (current.equals(next)) return false;

    const transitions = {
      'pending':     ['in-progress'],
      'in-progress': ['done', 'pending'],
      'done':        ['pending'],
    };

    const allowed = transitions[current.value] ?? [];
    return allowed.includes(next.value);
  }

  /**
   * Count how many items in a list have the given status.
   * @param {import('../entities/Item.js').Item[]} items
   * @param {ItemStatus} status
   * @returns {number}
   */
  countByStatus(items, status) {
    if (!Array.isArray(items)) {
      throw new Error('items must be an array.');
    }
    if (!(status instanceof ItemStatus)) {
      throw new Error('status must be an ItemStatus instance.');
    }
    return items.filter((item) => item.status.equals(status)).length;
  }

  /**
   * Returns true if all items in the list are done.
   * @param {import('../entities/Item.js').Item[]} items
   * @returns {boolean}
   */
  areAllDone(items) {
    if (!Array.isArray(items) || items.length === 0) return false;
    return items.every((item) => item.status.isDone());
  }
}
