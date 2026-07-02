/**
 * @layer application/use-cases
 *
 * ListNotesUseCase — retrieves all notes, newest first.
 *
 * Imports: only from domain/ or application/
 */

import { NoteDomainService } from '../../domain/services/NoteDomainService.js';
import { INoteRepository } from '../../domain/repositories/INoteRepository.js'; // eslint-disable-line no-unused-vars
import { NoteMapper } from '../mappers/NoteMapper.js';

export class ListNotesUseCase {
  /** @type {INoteRepository} */
  #repository;

  /**
   * @param {INoteRepository} noteRepository
   */
  constructor(noteRepository) {
    this.#repository = noteRepository;
  }

  /**
   * @returns {Promise<import('../dtos/NoteResponseDTO.js').NoteResponseDTO[]>}
   */
  async execute() {
    const notes = await this.#repository.findAll();
    const sorted = NoteDomainService.sortByNewest(notes);
    return NoteMapper.toDTOList(sorted);
  }
}
