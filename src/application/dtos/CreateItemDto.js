/**
 * @layer application
 * @description Input DTO for the CreateItemUseCase.
 *
 * Plain data container — no logic, no domain types.
 */

export class CreateItemDto {
  /**
   * @param {object} props
   * @param {string} props.title
   * @param {string} [props.description]
   */
  constructor({ title, description = '' }) {
    this.title = title;
    this.description = description;
    Object.freeze(this);
  }
}
