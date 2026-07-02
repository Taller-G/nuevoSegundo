/**
 * @layer application/dtos
 *
 * CreateNoteDTO — input contract for the CreateNoteUseCase.
 *
 * Imports: only from domain/ or application/
 */

/**
 * @typedef {object} CreateNoteDTO
 * @property {string} content - The text body of the note (1–2000 chars).
 */

/**
 * Factory / validator for the CreateNoteDTO.
 * Performs lightweight structural validation before the use case runs.
 *
 * @param {unknown} raw
 * @returns {CreateNoteDTO}
 */
export function createCreateNoteDTO(raw) {
  if (raw === null || typeof raw !== 'object') {
    throw new Error('CreateNoteDTO: input must be an object.');
  }

  const { content } = /** @type {Record<string, unknown>} */ (raw);

  if (typeof content !== 'string') {
    throw new Error('CreateNoteDTO: "content" must be a string.');
  }

  return { content };
}
