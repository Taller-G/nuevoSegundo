/**
 * @layer application
 * @description Input DTO for the UpdateItemStatusUseCase.
 */

export class UpdateItemStatusDto {
  /**
   * @param {object} props
   * @param {string} props.id     - The item's id string.
   * @param {string} props.status - The target status string.
   */
  constructor({ id, status }) {
    this.id = id;
    this.status = status;
    Object.freeze(this);
  }
}
