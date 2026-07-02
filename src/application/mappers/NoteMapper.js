/**
 * @layer application/mappers
 *
 * NoteMapper — converts between Note domain entities and NoteResponseDTOs.
 *
 * Imports: only from domain/ or application/
 */

import { Note } from '../../domain/entities/Note.js'; // eslint-disable-line no-unused-vars
import { createNoteResponseDTO } from '../dtos/NoteResponseDTO.js';

export class NoteMapper {
  /**
   * Map a single Note entity to a NoteResponseDTO.
   * @param {Note} note
   * @returns {import('../dtos/NoteResponseDTO.js').NoteResponseDTO}
   */
  static toDTO(note) {
    return createNoteResponseDTO({
      id: note.id.value,
      content: note.content.value,
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
    });
  }

  /**
   * Map an array of Note entities to an array of NoteResponseDTOs.
   * @param {Note[]} notes
   * @returns {import('../dtos/NoteResponseDTO.js').NoteResponseDTO[]}
   */
  static toDTOList(notes) {
    return notes.map(NoteMapper.toDTO);
  }
}
