/**
 * @layer application
 * @description Mapper — converts domain entities ↔ DTOs.
 *
 * Keeps serialisation logic out of both the entity and the use case.
 * Imports from domain/ and application/.
 */

import { ItemResponseDto } from '../dtos/ItemResponseDto.js';

export class ItemMapper {
  /**
   * Domain entity → output DTO.
   * @param {import('../../domain/entities/Item.js').Item} item
   * @returns {ItemResponseDto}
   */
  static toResponseDto(item) {
    return new ItemResponseDto({
      id: item.id.value,
      title: item.title,
      description: item.description,
      status: item.status.value,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    });
  }

  /**
   * Array of domain entities → array of output DTOs.
   * @param {import('../../domain/entities/Item.js').Item[]} items
   * @returns {ItemResponseDto[]}
   */
  static toResponseDtoList(items) {
    return items.map((item) => ItemMapper.toResponseDto(item));
  }
}
