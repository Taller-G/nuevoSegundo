/**
 * @layer interfaces
 * @description ItemController — thin adapter between user events and use cases.
 *
 * Responsibilities:
 *   1. Validate raw input (schema only, not business rules).
 *   2. Build the correct DTO.
 *   3. Call the appropriate use case.
 *   4. Return or broadcast the result for rendering.
 *
 * No business logic lives here.
 * Imports only from application/.
 */

import { CreateItemDto } from '../../application/dtos/CreateItemDto.js';
import { UpdateItemStatusDto } from '../../application/dtos/UpdateItemStatusDto.js';

export class ItemController {
  /**
   * @param {object} useCases
   * @param {import('../../application/use-cases/CreateItemUseCase.js').CreateItemUseCase}           useCases.createItem
   * @param {import('../../application/use-cases/GetAllItemsUseCase.js').GetAllItemsUseCase}         useCases.getAllItems
   * @param {import('../../application/use-cases/UpdateItemStatusUseCase.js').UpdateItemStatusUseCase} useCases.updateItemStatus
   * @param {import('../../application/use-cases/DeleteItemUseCase.js').DeleteItemUseCase}           useCases.deleteItem
   */
  constructor({ createItem, getAllItems, updateItemStatus, deleteItem }) {
    this.#createItem = createItem;
    this.#getAllItems = getAllItems;
    this.#updateItemStatus = updateItemStatus;
    this.#deleteItem = deleteItem;
  }

  #createItem;
  #getAllItems;
  #updateItemStatus;
  #deleteItem;

  // ── Handlers ───────────────────────────────────────────────────────────────

  /**
   * Handle item creation from a form submission.
   * @param {{ title: string, description: string }} rawInput
   * @returns {Promise<{ ok: boolean, data?: object, error?: string }>}
   */
  async handleCreate(rawInput) {
    const title = String(rawInput.title ?? '').trim();
    const description = String(rawInput.description ?? '').trim();

    if (!title) {
      return { ok: false, error: 'Title is required.' };
    }
    if (title.length > 120) {
      return { ok: false, error: 'Title must not exceed 120 characters.' };
    }
    if (description.length > 500) {
      return { ok: false, error: 'Description must not exceed 500 characters.' };
    }

    try {
      const dto = new CreateItemDto({ title, description });
      const result = await this.#createItem.execute(dto);
      return { ok: true, data: result };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  /**
   * Handle loading of all items.
   * @returns {Promise<{ ok: boolean, data?: object, error?: string }>}
   */
  async handleGetAll() {
    try {
      const result = await this.#getAllItems.execute();
      return { ok: true, data: result };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  /**
   * Handle a status change triggered by the UI.
   * @param {{ id: string, status: string }} rawInput
   * @returns {Promise<{ ok: boolean, data?: object, error?: string }>}
   */
  async handleUpdateStatus(rawInput) {
    const id = String(rawInput.id ?? '').trim();
    const status = String(rawInput.status ?? '').trim();

    if (!id) return { ok: false, error: 'Item id is required.' };
    if (!status) return { ok: false, error: 'Target status is required.' };

    try {
      const dto = new UpdateItemStatusDto({ id, status });
      const result = await this.#updateItemStatus.execute(dto);
      return { ok: true, data: result };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  /**
   * Handle item deletion triggered by the UI.
   * @param {{ id: string }} rawInput
   * @returns {Promise<{ ok: boolean, error?: string }>}
   */
  async handleDelete(rawInput) {
    const id = String(rawInput.id ?? '').trim();
    if (!id) return { ok: false, error: 'Item id is required.' };

    try {
      await this.#deleteItem.execute({ id });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }
}
