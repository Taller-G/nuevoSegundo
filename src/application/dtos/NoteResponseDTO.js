/**
 * @layer application/dtos
 *
 * NoteResponseDTO — the shape returned by every note-related use case.
 * Consumers (interfaces layer) receive ONLY this shape — never a domain entity.
 *
 * Imports: only from domain/ or application/
 */

/**
 * @typedef {object} NoteResponseDTO
 * @property {string} id
 * @property {string} content
 * @property {string} createdAt  - ISO 8601
 * @property {string} updatedAt  - ISO 8601
 */

/**
 * Plain-object factory for NoteResponseDTO.
 * @param {object} params
 * @param {string} params.id
 * @param {string} params.content
 * @param {string} params.createdAt
 * @param {string} params.updatedAt
 * @returns {NoteResponseDTO}
 */
export function createNoteResponseDTO({ id, content, createdAt, updatedAt }) {
  return Object.freeze({ id, content, createdAt, updatedAt });
}
