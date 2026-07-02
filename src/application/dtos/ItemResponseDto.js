/**
 * @layer application
 * @description Output DTO returned by Item use cases.
 *
 * Contains only primitive values — no domain entities leak out.
 */

export class ItemResponseDto {
  /**
   * @param {object} props
   * @param {string} props.id
   * @param {string} props.title
   * @param {string} props.description
   * @param {string} props.status
   * @param {string} props.createdAt  - ISO 8601 string
   * @param {string} props.updatedAt  - ISO 8601 string
   */
  constructor({ id, title, description, status, createdAt, updatedAt }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    Object.freeze(this);
  }
}
