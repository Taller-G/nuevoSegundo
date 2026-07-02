/**
 * @layer domain/repositories
 *
 * INoteRepository — repository interface (contract).
 * Infrastructure MUST implement this; domain knows nothing about storage.
 *
 * Imports: only from domain/
 */

import { Note } from '../entities/Note.js'; // eslint-disable-line no-unused-vars
import { NoteId } from '../value-objects/NoteId.js'; // eslint-disable-line no-unused-vars

/**
 * Repository interface for Note persistence.
 *
 * Implement this class in the infrastructure layer.
 * All methods are async to keep the interface storage-agnostic
 * (even though localStorage is synchronous, network-backed stores are not).
 *
 * @interface
 */
export class INoteRepository {
  /**
   * Persist a new or updated Note.
   * @param {Note} note
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async save(note) {
    throw new Error('INoteRepository.save() must be implemented.');
  }

  /**
   * Find a Note by its identity.
   * @param {NoteId} id
   * @returns {Promise<Note|null>}
   */
  // eslint-disable-next-line no-unused-vars
  async findById(id) {
    throw new Error('INoteRepository.findById() must be implemented.');
  }

  /**
   * Return all persisted Notes, ordered by createdAt descending (newest first).
   * @returns {Promise<Note[]>}
   */
  async findAll() {
    throw new Error('INoteRepository.findAll() must be implemented.');
  }

  /**
   * Remove a Note permanently.
   * @param {NoteId} id
   * @returns {Promise<void>}
   */
  // eslint-disable-next-line no-unused-vars
  async delete(id) {
    throw new Error('INoteRepository.delete() must be implemented.');
  }
}
