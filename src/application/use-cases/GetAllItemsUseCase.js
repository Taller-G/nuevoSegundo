/**
 * @layer application
 * @description Use Case — retrieve all items with aggregate statistics.
 */

import { ItemStatus } from '../../domain/value-objects/ItemStatus.js';
import { ItemDomainService } from '../../domain/services/ItemDomainService.js';
import { ItemMapper } from '../mappers/ItemMapper.js';
import { ItemListResponseDto } from '../dtos/ItemListResponseDto.js';

export class GetAllItemsUseCase {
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
   * @returns {Promise<import('../dtos/ItemListResponseDto.js').ItemListResponseDto>}
   */
  async execute() {
    const items = await this.#itemRepository.findAll();

    const dtos = ItemMapper.toResponseDtoList(items);

    return new ItemListResponseDto({
      items: dtos,
      totalCount: items.length,
      pendingCount: this.#domainService.countByStatus(items, ItemStatus.pending()),
      inProgressCount: this.#domainService.countByStatus(items, ItemStatus.inProgress()),
      doneCount: this.#domainService.countByStatus(items, ItemStatus.done()),
    });
  }
}
