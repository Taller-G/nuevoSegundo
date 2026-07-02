/**
 * @layer domain
 * @description Repository Interface — contract for Item persistence.
 *
 * This file describes WHAT operations exist; it does NOT implement them.
 * The implementation lives in infrastructure/.
 *
 * Using a JS class with thrown errors creates a clear contract that
 * infrastructure implementations must fulfil.
 */

export class IItemRepository {
  /**
   * Persist a new Item or update an existing one.
   * @param {import('../entities/Item.js').Item} item
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async save(_item) {
    throw new Error('IItemRepository.save() must be implemented.');
  }

  /**
   * Retrieve a single Item by its id string.
   * @param {string} id
   * @returns {Promise<import('../entities/Item.js').Item | null>}
   */
  // eslint-disable-next-line no-unused-vars
  async findById(_id) {
    throw new Error('IItemRepository.findById() must be implemented.');
  }

  /**
   * Retrieve all persisted Items.
   * @returns {Promise<import('../entities/Item.js').Item[]>}
   */
  async findAll() {
    throw new Error('IItemRepository.findAll() must be implemented.');
  }

  /**
   * Remove an Item by its id string.
   * @param {string} id
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async deleteById(_id) {
    throw new Error('IItemRepository.deleteById() must be implemented.');
  }
}
