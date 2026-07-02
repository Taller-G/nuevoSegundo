/**
 * @layer domain/services
 *
 * NoteDomainService — domain logic that spans more than one entity
 * or doesn't naturally belong to a single aggregate.
 *
 * Imports: only from domain/
 */

import { Note } from '../entities/Note.js';

export class NoteDomainService {
  /**
   * Determine whether a collection of notes contains a duplicate content.
   * Business rule: two notes are "duplicates" when their content is identical
   * (case-insensitive, ignoring leading/trailing whitespace).
   *
   * @param {Note[]}  existingNotes
   * @param {string}  candidateContent
   * @returns {boolean}
   */
  static isDuplicateContent(existingNotes, candidateContent) {
    if (!Array.isArray(existingNotes)) {
      throw new Error('existingNotes must be an array.');
    }
    if (typeof candidateContent !== 'string') {
      throw new Error('candidateContent must be a string.');
    }

    const normalised = candidateContent.trim().toLowerCase();

    return existingNotes.some(
      (note) => note.content.value.toLowerCase() === normalised
    );
  }

  /**
   * Sort notes by creation date, newest first.
   * Returns a new array — does not mutate the input.
   *
   * @param {Note[]} notes
   * @returns {Note[]}
   */
  static sortByNewest(notes) {
    if (!Array.isArray(notes)) {
      throw new Error('notes must be an array.');
    }
    return [...notes].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}
