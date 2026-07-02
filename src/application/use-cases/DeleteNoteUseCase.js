/**
 * @layer application/use-cases
 *
 * DeleteNoteUseCase — removes a note by its id.
 *
 * Imports: only from domain/ or application/
 */

import { NoteId } from '../../domain/value-objects/NoteId.js';
import { NoteNotFoundException } from '../../domain/exceptions/DomainException.js';
import { INoteRepository } from '../../domain/repositories/INoteRepository.js'; // eslint-disable-line no-unused-vars

/**
 * @typedef {object} DeleteNoteDTO
 * @property {string} id
 */

export class DeleteNoteUseCase {
  /** @type {INoteRepository} */
  #repository;

  /**
   * @param {INoteRepository} noteRepository
   */
  constructor(noteRepository) {
    this.#repository = noteRepository;
  }

  /**
   * @param {DeleteNoteDTO} dto
   * @returns {Promise<void>}
   */
  async execute({ id }) {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new Error('DeleteNoteUseCase: "id" must be a non-empty string.');
    }

    const noteId = NoteId.fromString(id);
    const note = await this.#repository.findById(noteId);

    if (!note) {
      throw new NoteNotFoundException(id);
    }

    await this.#repository.delete(noteId);
  }
}
