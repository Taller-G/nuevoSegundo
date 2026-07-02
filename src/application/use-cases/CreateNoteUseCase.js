/**
 * @layer application/use-cases
 *
 * CreateNoteUseCase — creates and persists a new Note.
 *
 * Dependencies injected via constructor (no infrastructure knowledge here).
 * Imports: only from domain/ or application/
 */

import { Note } from '../../domain/entities/Note.js';
import { NoteDomainService } from '../../domain/services/NoteDomainService.js';
import { DuplicateNoteException } from '../../domain/exceptions/DomainException.js';
import { INoteRepository } from '../../domain/repositories/INoteRepository.js'; // eslint-disable-line no-unused-vars
import { createCreateNoteDTO } from '../dtos/CreateNoteDTO.js';
import { NoteMapper } from '../mappers/NoteMapper.js';

export class CreateNoteUseCase {
  /** @type {INoteRepository} */
  #repository;

  /**
   * @param {INoteRepository} noteRepository
   */
  constructor(noteRepository) {
    this.#repository = noteRepository;
  }

  /**
   * @param {import('../dtos/CreateNoteDTO.js').CreateNoteDTO} rawDTO
   * @returns {Promise<import('../dtos/NoteResponseDTO.js').NoteResponseDTO>}
   */
  async execute(rawDTO) {
    const dto = createCreateNoteDTO(rawDTO);

    // Business rule: reject duplicates
    const existing = await this.#repository.findAll();
    if (NoteDomainService.isDuplicateContent(existing, dto.content)) {
      throw new DuplicateNoteException();
    }

    const note = Note.create({ content: dto.content });
    await this.#repository.save(note);

    return NoteMapper.toDTO(note);
  }
}
