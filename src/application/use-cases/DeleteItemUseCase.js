/**
 * @layer application
 * @description Use Case — permanently remove an Item.
 */

export class DeleteItemUseCase {
  /**
   * @param {import('../../domain/repositories/IItemRepository.js').IItemRepository} itemRepository
   */
  constructor(itemRepository) {
    this.#itemRepository = itemRepository;
  }

  /** @type {import('../../domain/repositories/IItemRepository.js').IItemRepository} */
  #itemRepository;

  /**
   * @param {{ id: string }} dto
   * @returns {Promise<void>}
   * @throws {Error} If the item does not exist.
   */
  async execute(dto) {
    const item = await this.#itemRepository.findById(dto.id);
    if (!item) {
      throw new Error(`Item with id "${dto.id}" not found.`);
    }

    await this.#itemRepository.deleteById(dto.id);
  }
}
