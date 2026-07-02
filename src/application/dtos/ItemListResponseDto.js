/**
 * @layer application
 * @description Output DTO for operations that return a list of items
 * together with aggregate statistics.
 */

export class ItemListResponseDto {
  /**
   * @param {object} props
   * @param {import('./ItemResponseDto.js').ItemResponseDto[]} props.items
   * @param {number} props.totalCount
   * @param {number} props.pendingCount
   * @param {number} props.inProgressCount
   * @param {number} props.doneCount
   */
  constructor({ items, totalCount, pendingCount, inProgressCount, doneCount }) {
    this.items = items;
    this.totalCount = totalCount;
    this.pendingCount = pendingCount;
    this.inProgressCount = inProgressCount;
    this.doneCount = doneCount;
    Object.freeze(this);
  }
}
