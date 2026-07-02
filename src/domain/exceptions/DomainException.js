/**
 * @layer domain/exceptions
 *
 * DomainException — base class for all domain-level errors.
 * Lets the interfaces layer distinguish domain validation failures
 * from unexpected runtime errors without coupling to infrastructure.
 *
 * Imports: NOTHING outside domain/
 */

export class DomainException extends Error {
  /**
   * @param {string} message
   * @param {string} [code]
   */
  constructor(message, code = 'DOMAIN_ERROR') {
    super(message);
    this.name = 'DomainException';
    this.code = code;

    // Maintain proper prototype chain in transpiled environments
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DomainException);
    }
  }
}

export class NoteNotFoundException extends DomainException {
  /** @param {string} id */
  constructor(id) {
    super(`Note with id "${id}" was not found.`, 'NOTE_NOT_FOUND');
    this.name = 'NoteNotFoundException';
  }
}

export class DuplicateNoteException extends DomainException {
  constructor() {
    super('A note with the same content already exists.', 'DUPLICATE_NOTE');
    this.name = 'DuplicateNoteException';
  }
}
