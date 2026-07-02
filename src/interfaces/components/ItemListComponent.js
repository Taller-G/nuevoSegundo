/**
 * @layer interfaces
 * @description ItemListComponent — renders the item list and handles
 * status-change and delete interactions.
 *
 * All data comes from use cases (via controller).
 * Presentation logic only — no business rules.
 */

import { ItemStatus } from '../../domain/value-objects/ItemStatus.js';

/** @type {Record<string, string>} */
const STATUS_LABELS = {
  'pending':     'Pending',
  'in-progress': 'In Progress',
  'done':        'Done',
};

/** @type {Record<string, string>} */
const STATUS_BADGE_CLASS = {
  'pending':     'badge--pending',
  'in-progress': 'badge--in-progress',
  'done':        'badge--done',
};

export class ItemListComponent {
  /**
   * @param {object} params
   * @param {HTMLElement} params.container
   * @param {import('../controllers/ItemController.js').ItemController} params.controller
   */
  constructor({ container, controller }) {
    this.#container = container;
    this.#controller = controller;
  }

  #container;
  #controller;

  /** Fetch all items and re-render the list. */
  async refresh() {
    const response = await this.#controller.handleGetAll();

    if (!response.ok) {
      this.#container.innerHTML = `
        <p class="list-error" role="alert">Failed to load items: ${response.error}</p>
      `;
      return;
    }

    this.#render(response.data);
  }

  /**
   * @param {import('../../application/dtos/ItemListResponseDto.js').ItemListResponseDto} data
   */
  #render(data) {
    this.#container.innerHTML = `
      ${this.#statsTemplate(data)}
      ${this.#listTemplate(data.items)}
    `;
    this.#attachListeners();
  }

  /**
   * @param {import('../../application/dtos/ItemListResponseDto.js').ItemListResponseDto} data
   * @returns {string}
   */
  #statsTemplate(data) {
    return `
      <div class="stats-bar" aria-label="Item statistics">
        <div class="stats-bar__item">
          <span class="stats-bar__count">${data.totalCount}</span>
          <span class="stats-bar__label">Total</span>
        </div>
        <div class="stats-bar__item">
          <span class="stats-bar__count stats-bar__count--pending">${data.pendingCount}</span>
          <span class="stats-bar__label">Pending</span>
        </div>
        <div class="stats-bar__item">
          <span class="stats-bar__count stats-bar__count--in-progress">${data.inProgressCount}</span>
          <span class="stats-bar__label">In Progress</span>
        </div>
        <div class="stats-bar__item">
          <span class="stats-bar__count stats-bar__count--done">${data.doneCount}</span>
          <span class="stats-bar__label">Done</span>
        </div>
      </div>
    `;
  }

  /**
   * @param {import('../../application/dtos/ItemResponseDto.js').ItemResponseDto[]} items
   * @returns {string}
   */
  #listTemplate(items) {
    if (items.length === 0) {
      return `
        <div class="list-empty" role="status">
          <p class="list-empty__message">No items yet. Add your first item above!</p>
        </div>
      `;
    }

    const cards = items.map((item) => this.#cardTemplate(item)).join('');
    return `<ul class="item-list" aria-label="Items">${cards}</ul>`;
  }

  /**
   * @param {import('../../application/dtos/ItemResponseDto.js').ItemResponseDto} item
   * @returns {string}
   */
  #cardTemplate(item) {
    const badgeClass = STATUS_BADGE_CLASS[item.status] ?? '';
    const statusLabel = STATUS_LABELS[item.status] ?? item.status;
    const date = new Date(item.createdAt).toLocaleDateString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
    });

    const nextStatuses = this.#getNextStatuses(item.status);
    const statusButtons = nextStatuses
      .map((s) => `
        <button
          class="btn btn--ghost btn--sm"
          data-action="update-status"
          data-id="${this.#escape(item.id)}"
          data-status="${s}"
          aria-label="Mark as ${STATUS_LABELS[s]}"
        >
          → ${STATUS_LABELS[s]}
        </button>
      `)
      .join('');

    return `
      <li class="card" data-id="${this.#escape(item.id)}" data-status="${item.status}">
        <div class="card__header">
          <span class="badge ${badgeClass}" aria-label="Status: ${statusLabel}">${statusLabel}</span>
          <time class="card__date" datetime="${item.createdAt}">${date}</time>
        </div>

        <h3 class="card__title">${this.#escape(item.title)}</h3>

        ${item.description
          ? `<p class="card__description">${this.#escape(item.description)}</p>`
          : ''}

        <div class="card__actions">
          ${statusButtons}
          <button
            class="btn btn--danger btn--sm"
            data-action="delete"
            data-id="${this.#escape(item.id)}"
            aria-label="Delete item: ${this.#escape(item.title)}"
          >
            Delete
          </button>
        </div>
      </li>
    `;
  }

  /**
   * Return the allowed next status values for a given current status.
   * Note: this is presentation logic (which buttons to show), not a
   * business rule — business rules are enforced by the domain service.
   * @param {string} currentStatus
   * @returns {string[]}
   */
  #getNextStatuses(currentStatus) {
    const transitions = {
      'pending':     ['in-progress'],
      'in-progress': ['done', 'pending'],
      'done':        ['pending'],
    };
    return transitions[currentStatus] ?? [];
  }

  #attachListeners() {
    this.#container.addEventListener('click', async (event) => {
      const btn = event.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === 'update-status') {
        await this.#handleStatusUpdate(id, btn.dataset.status);
      } else if (action === 'delete') {
        await this.#handleDelete(id, btn);
      }
    });
  }

  /**
   * @param {string} id
   * @param {string} status
   */
  async #handleStatusUpdate(id, status) {
    const response = await this.#controller.handleUpdateStatus({ id, status });
    if (response.ok) {
      await this.refresh();
    } else {
      this.#showToast(response.error, 'error');
    }
  }

  /**
   * @param {string} id
   * @param {HTMLElement} btn
   */
  async #handleDelete(id, btn) {
    const card = btn.closest('.card');
    const title = card?.querySelector('.card__title')?.textContent ?? 'this item';
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    const response = await this.#controller.handleDelete({ id });
    if (response.ok) {
      await this.refresh();
    } else {
      this.#showToast(response.error, 'error');
    }
  }

  /**
   * Display a brief toast notification.
   * @param {string} message
   * @param {'error'|'success'} type
   */
  #showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 4000);
  }

  /**
   * Escape HTML special characters to prevent XSS.
   * @param {string} str
   * @returns {string}
   */
  #escape(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
