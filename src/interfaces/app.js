/**
 * @layer interfaces
 * @description Composition Root — wires up all dependencies and bootstraps the app.
 *
 * This is the ONLY place where concrete infrastructure classes are instantiated
 * and injected. Everything else depends on abstractions.
 *
 * Order of assembly:
 *   1. Infrastructure  (repository implementations)
 *   2. Application     (use cases, injected with repositories)
 *   3. Interfaces      (controller, injected with use cases)
 *   4. UI Components   (injected with controller)
 *   5. Mount & run
 */

// ── 1. Infrastructure ──────────────────────────────────────────────────────
import { LocalStorageItemRepository } from '../infrastructure/repositories/LocalStorageItemRepository.js';

// ── 2. Application — Use Cases ─────────────────────────────────────────────
import { CreateItemUseCase } from '../application/use-cases/CreateItemUseCase.js';
import { GetAllItemsUseCase } from '../application/use-cases/GetAllItemsUseCase.js';
import { UpdateItemStatusUseCase } from '../application/use-cases/UpdateItemStatusUseCase.js';
import { DeleteItemUseCase } from '../application/use-cases/DeleteItemUseCase.js';

// ── 3. Interfaces — Controller & Components ────────────────────────────────
import { ItemController } from './controllers/ItemController.js';
import { ItemFormComponent } from './components/ItemFormComponent.js';
import { ItemListComponent } from './components/ItemListComponent.js';

// ── Bootstrap ──────────────────────────────────────────────────────────────

function bootstrap() {
  // 1. Infrastructure
  const itemRepository = new LocalStorageItemRepository();

  // 2. Use cases
  const createItemUseCase = new CreateItemUseCase(itemRepository);
  const getAllItemsUseCase = new GetAllItemsUseCase(itemRepository);
  const updateItemStatusUseCase = new UpdateItemStatusUseCase(itemRepository);
  const deleteItemUseCase = new DeleteItemUseCase(itemRepository);

  // 3. Controller
  const itemController = new ItemController({
    createItem: createItemUseCase,
    getAllItems: getAllItemsUseCase,
    updateItemStatus: updateItemStatusUseCase,
    deleteItem: deleteItemUseCase,
  });

  // 4. UI targets
  const formContainer = document.getElementById('form-container');
  const listContainer = document.getElementById('list-container');

  if (!formContainer || !listContainer) {
    throw new Error('Bootstrap failed: required DOM containers not found.');
  }

  // 5. Components
  const listComponent = new ItemListComponent({
    container: listContainer,
    controller: itemController,
  });

  const formComponent = new ItemFormComponent({
    container: formContainer,
    controller: itemController,
    onItemCreated: () => listComponent.refresh(),
  });

  // 6. Mount & initial render
  formComponent.mount();
  listComponent.refresh();
}

// Run after the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
