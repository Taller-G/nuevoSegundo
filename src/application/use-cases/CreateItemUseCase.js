/**
 * @layer application
 * @description Use Case — create a new Item and persist it.
 *
 * Receives its dependencies via constructor (Dependency Injection).
 * Returns an output DTO — never a domain entity.
 */

import { Item } from '../../domain/entities/Item.js';
import { ItemMapper } from '../mappers/ItemMapper.js';

export class CreateItemUseCase {
  /**
   * @param {import('../../domain/repositories/IItemRepository.js').IItemRepository} itemRepository
   */
  constructor(itemRepository) {
    this.#itemRepository = itemRepository;
  }

  /** @type {import('../../domain/repositories/IItemRepository.js').IItemRepository} */
  #itemRepository;

  /**
   * @param {import('../dtos/CreateItemDto.js').CreateItemDto} dto
   * @returns {Promise<import('../dtos/ItemResponseDto.js').ItemResponseDto>}
   */
  async execute(dto) {
    const item = Item.create({
      title: dto.title,
      description: dto.description,
    });

    await this.#itemRepository.save(item);

    return ItemMapper.toResponseDto(item);
  }
}
