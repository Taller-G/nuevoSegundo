/**
 * @layer application/use-cases
 *
 * GetNoteUseCase — retrieves a single note by id.
 *
 * Imports: only from domain/ or application/
 */

import { NoteId } from '../../domain/value-objects/NoteId.js';
import { NoteNotFoundException } from '../../domain/exceptions/DomainException.js';
import { INoteRepository } from '../../domain/repositories/INoteRepository.js'; // eslint-disable-line no-unused-vars
import { NoteMapper } from '../mappers/NoteMapper.js';

/**
 * @typedef {object} GetNoteDTO
 * @property {string} id
 */

export class GetNoteUseCase {
  /** @type {INoteRepository} */
  #repository;

  /**
   * @param {INoteRepository} noteRepository
   */
  constructor(noteRepository) {
    this.#repository = noteRepository;
  }

  /**
   * @param {GetNoteDTO} dto
   * @returns {Promise<import('../dtos/NoteResponseDTO.js').NoteResponseDTO>}
   */
  async execute({ id }) {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new Error('GetNoteUseCase: "id" must be a non-empty string.');
    }

    const noteId = NoteId.fromString(id);
    const note = await this.#repository.findById(noteId);

    if (!note) {
      throw new NoteNotFoundException(id);
    }

    return NoteMapper.toDTO(note);
  }
}
