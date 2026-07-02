/**
 * @layer interfaces
 * @description ItemFormComponent — renders and manages the "Add Item" form.
 *
 * Handles DOM interaction only.
 * Calls ItemController for all actions — contains zero business logic.
 */

export class ItemFormComponent {
  /**
   * @param {object} params
   * @param {HTMLElement} params.container - The DOM node to mount this component into.
   * @param {import('../controllers/ItemController.js').ItemController} params.controller
   * @param {() => void} params.onItemCreated - Callback to refresh the list.
   */
  constructor({ container, controller, onItemCreated }) {
    this.#container = container;
    this.#controller = controller;
    this.#onItemCreated = onItemCreated;
  }

  #container;
  #controller;
  #onItemCreated;

  /** Mount the form HTML into the container. */
  mount() {
    this.#container.innerHTML = this.#template();
    this.#attachListeners();
  }

  /** @returns {string} */
  #template() {
    return `
      <form class="item-form" id="item-form" novalidate>
        <h2 class="item-form__title">Add New Item</h2>

        <div class="form-group">
          <label class="form-label" for="item-title">
            Title <span class="form-label__required" aria-hidden="true">*</span>
          </label>
          <input
            class="form-input"
            type="text"
            id="item-title"
            name="title"
            placeholder="Enter a title…"
            maxlength="120"
            autocomplete="off"
            required
            aria-required="true"
          />
          <span class="form-error" id="title-error" role="alert" aria-live="polite"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="item-description">Description</label>
          <textarea
            class="form-input form-input--textarea"
            id="item-description"
            name="description"
            placeholder="Optional description…"
            maxlength="500"
            rows="3"
          ></textarea>
          <span class="form-hint" id="desc-counter">0 / 500</span>
        </div>

        <div class="form-actions">
          <button class="btn btn--primary" type="submit">
            <span class="btn__icon" aria-hidden="true">+</span>
            Add Item
          </button>
        </div>

        <div class="form-feedback" id="form-feedback" role="alert" aria-live="polite"></div>
      </form>
    `;
  }

  #attachListeners() {
    const form = this.#container.querySelector('#item-form');
    const titleInput = this.#container.querySelector('#item-title');
    const descInput = this.#container.querySelector('#item-description');
    const descCounter = this.#container.querySelector('#desc-counter');
    const titleError = this.#container.querySelector('#title-error');
    const feedback = this.#container.querySelector('#form-feedback');

    descInput.addEventListener('input', () => {
      descCounter.textContent = `${descInput.value.length} / 500`;
    });

    titleInput.addEventListener('input', () => {
      titleError.textContent = '';
      titleInput.classList.remove('form-input--error');
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      feedback.textContent = '';
      feedback.className = 'form-feedback';

      const response = await this.#controller.handleCreate({
        title: titleInput.value,
        description: descInput.value,
      });

      if (!response.ok) {
        if (response.error.toLowerCase().includes('title')) {
          titleError.textContent = response.error;
          titleInput.classList.add('form-input--error');
          titleInput.focus();
        } else {
          feedback.textContent = response.error;
          feedback.classList.add('form-feedback--error');
        }
        return;
      }

      // Success
      form.reset();
      descCounter.textContent = '0 / 500';
      feedback.textContent = 'Item added successfully!';
      feedback.classList.add('form-feedback--success');

      setTimeout(() => {
        feedback.textContent = '';
        feedback.className = 'form-feedback';
      }, 3000);

      this.#onItemCreated();
    });
  }
}
