/**
 * @layer application
 * @description Use Case — update the status of an existing Item.
 *
 * Delegates the transition validation to ItemDomainService.
 */

import { ItemStatus } from '../../domain/value-objects/ItemStatus.js';
import { ItemDomainService } from '../../domain/services/ItemDomainService.js';
import { ItemMapper } from '../mappers/ItemMapper.js';

export class UpdateItemStatusUseCase {
  /**
   * @param {import('../../domain/repositories/IItemRepository.js').IItemRepository} itemRepository
   */
  constructor(itemRepository) {
    this.#itemRepository = itemRepository;
    this.#domainService = new ItemDomainService();
  }

  /** @type {import('../../domain/repositories/IItemRepository.js').IItemRepository} */
  #itemRepository;

  /** @type {ItemDomainService} */
  #domainService;

  /**
   * @param {import('../dtos/UpdateItemStatusDto.js').UpdateItemStatusDto} dto
   * @returns {Promise<import('../dtos/ItemResponseDto.js').ItemResponseDto>}
   * @throws {Error} If the item is not found or the transition is not allowed.
   */
  async execute(dto) {
    const item = await this.#itemRepository.findById(dto.id);
    if (!item) {
      throw new Error(`Item with id "${dto.id}" not found.`);
    }

    const nextStatus = ItemStatus.fromString(dto.status);

    if (!this.#domainService.isTransitionAllowed(item.status, nextStatus)) {
      throw new Error(
        `Status transition from "${item.status.value}" to "${nextStatus.value}" is not allowed.`,
      );
    }

    const updated = item.withStatus(nextStatus);
    await this.#itemRepository.save(updated);

    return ItemMapper.toResponseDto(updated);
  }
}
