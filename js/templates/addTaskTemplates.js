import { getDisplayName, escapeHtml } from "../utils/format.js";

/**
 * Returns the HTML template for the add task dialog.
 * @param {string} status - The initial status for the new task
 * @returns {string} HTML string of the add task dialog
 */
export function getAddTaskDialogTemplate(status) {
  return `
    <section class="add-task add-task--dialog">
      <header class="add-task__dialog-header">
        <h1>Add Task</h1>
        <button class="add-task__close" data-action="close-dialog" aria-label="Close"><img src="./assets/icons/close.svg" alt=""></button>
      </header>
           <form class="task-form" data-status="${status}" id="add-task-form" novalidate>
          <div class="task-form__column">
              <div class="task-form__field">
                  <label for="title">Title<span class="task-form__required">*</span></label>
                  <input type="text" class="task-form__input" id="title" name="title" placeholder="Enter a title" required data-error-msg="Please enter a title" autofocus />
                  <span class="task-form__error"></span>
              </div>
              <div class="task-form__field">
                  <label for="description">Description</label>
                  <textarea class="task-form__input" name="description" id="description" cols="30" rows="5" placeholder="Enter a Description"></textarea>
              </div>
              <div class="task-form__field">
                  <label for="due-date">Due date<span class="task-form__required">*</span></label>
                  <input type="date" class="task-form__input" id="due-date" name="due-date" required data-validate-date data-error-msg="Please pick a due date" />
                  <span class="task-form__error"></span>
              </div>
              <div class="task-form__field">
                  <label for="priority">Priority</label>
                  <div class="task-form__priority">
                      <button class="task-form__priority-btn task-form__priority-btn--urgent" data-action="set-priority" type="button">Urgent <span class="task-form__priority-icon"><img class="task-form__priority-img" src="./assets/icons/priority-urgent.svg" alt="Urgent priority icon"></span></button>
                      <button class="task-form__priority-btn task-form__priority-btn--medium task-form__priority-btn--active" data-action="set-priority" type="button">Medium<span class="task-form__priority-icon"><img class="task-form__priority-img" src="./assets/icons/priority-medium.svg" alt="Medium priority icon"></span></button>
                      <button class="task-form__priority-btn task-form__priority-btn--low" data-action="set-priority" type="button">Low<span class="task-form__priority-icon"><img class="task-form__priority-img" src="./assets/icons/priority-low.svg" alt="Low priority icon"></span></button>
                  </div>
              </div>
              <div class="task-form__field">
                  <label>Category<span class="task-form__required">*</span></label>
                  <div class="dropdown dropdown--category">
                      <input type="hidden" class="task-form__input" name="category" required data-error-msg="Please select a category" />
                      <span class="task-form__error"></span>
                      <button type="button" class="dropdown__trigger" data-action="toggle-dropdown" data-dropdown="category">
                          <span class="dropdown__placeholder">Select task category</span>
                          <img src="./assets/icons/arrow_drop_down.svg" class="dropdown__arrow" alt="">
                      </button>
                      <div class="dropdown__menu">
                          <div class="dropdown__list">
                              <div class="dropdown__option" data-action="select-category" data-value="technical-task">
                                  <span class="dropdown__label">Technical Task</span>
                              </div>
                              <div class="dropdown__option" data-action="select-category" data-value="user-story">
                                  <span class="dropdown__label">User Story</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          <div class="task-form__column task-form__column--right">
              <div class="task-form__field attachments">
                  <label for="attachmentsInput">Attachments</label>
                  <div class="attachments__header">
                      <p class="attachments__hint" id="attachmentsHint">Allowed file types are JPEG and PNG</p>
                      <button class="attachments__delete-all" type="button" data-action="delete-all-attachments" hidden>
                          <img class="attachments__delete-icon" src="./assets/icons/delete.svg" alt="">
                          Delete all
                      </button>
                  </div>
                  <label class="attachments__dropzone">
                      <span class="attachments__text--desktop">Drag a file or browse</span>
                      <span class="attachments__text--mobile">Upload file</span>
                      <svg class="attachments__plus-icon" viewBox="0 0 19 19" aria-hidden="true"><path d="M8 10.6667H0V8H8V0H10.6667V8H18.6667V10.6667H10.6667V18.6667H8V10.6667Z" fill="currentColor"/></svg>
                      <input class="attachments__input" id="attachmentsInput" type="file" accept="image/jpeg, image/png" multiple aria-describedby="attachmentsHint">
                  </label>
                  <span class="attachments__error" role="alert"></span>
                  <ul class="attachments__list"></ul>
              </div>

              <div class="task-form__field">
                  <label for="subtaskInput">Subtasks</label>
                  <div class="subtask__input-wrap">
                      <input
                          type="text"
                          class="subtask__input"
                          id="subtaskInput"
                          placeholder="Add new subtask"
                      />
                      <div class="subtask__actions">
                          <div class="subtask__confirm">
                              <button class="subtask__btn" data-action="clear-subtask" type="button">
                                  <img class="subtask__btn-icon" src="./assets/icons/close.svg" alt="Cancel">
                              </button>
                              <div class="subtask__divider"></div>
                              <button class="subtask__btn" data-action="add-subtask" type="button">
                                  <img class="subtask__btn-icon" src="./assets/icons/check-dark.svg" alt="Confirm">
                              </button>
                          </div>
                          <button class="subtask__btn subtask__plus" data-action="focus-subtask" type="button" aria-label="Add subtask"><svg class="subtask__btn-icon" viewBox="0 0 19 19" aria-hidden="true"><path d="M8 10.6667H0V8H8V0H10.6667V8H18.6667V10.6667H10.6667V18.6667H8V10.6667Z" fill="currentColor"/></svg></button>
                      </div>
                  </div>
                  <ul class="subtask__list"></ul>
              </div>
              <div class="task-form__field">
                  <label>Assigned to</label>
                  <div class="dropdown dropdown--assigned">
                      <button type="button" class="dropdown__trigger" data-action="toggle-dropdown" data-dropdown="assigned">
                          <span class="dropdown__placeholder">Select contacts to assign</span>
                          <img src="./assets/icons/arrow_drop_down.svg" class="dropdown__arrow" alt="">
                      </button>
                      <div class="dropdown__menu">
                          <div class="dropdown__list">
                          </div>
                      </div>
                  </div>
                  <div class="task-form__badges"></div>
              </div>
          </div>
      </form>
      <footer class="task-form__footer task-form__footer--dialog">
          <p><span class="task-form__required">*</span> This field is required</p>
          <div class="task-form__buttons">
              <button class="secondary-btn task-form__btn task-form__btn--clear" type="button" data-action="close-dialog">Cancel <svg class="task-form__btn-icon" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M6.243 6.243L11.486 11.486M1 11.486L6.243 6.243L1 11.486ZM11.486 1L6.242 6.243L11.486 1ZM6.242 6.243L1 1L6.242 6.243Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
              <button class="primary-btn task-form__btn task-form__btn--create" form="add-task-form" type="submit">Create Task <img class="task-form__btn-icon" src="./assets/icons/check.svg" alt="Check icon"></button>
          </div>
      </footer>
    </section>
  `;
}

/**
 * Returns the HTML of one contact option in the "Assigned to" dropdown.
 * @param {Object} contact - The contact with id, name and color
 * @param {string} initials - The initials of the contact
 * @returns {string} HTML string of the option
 */
export function getAssignOptionTemplate(contact, initials) {
  return `
    <div class="dropdown__option" data-action="toggle-contact" data-id="${contact.id}">
      <div class="dropdown__avatar" style="background:${escapeHtml(contact.color)}">${initials}</div>
        <span class="dropdown__label">${escapeHtml(getDisplayName(contact))}</span>
      <input type="checkbox" aria-label="Assign ${escapeHtml(contact.name)}">
    </div>
  `;
}

/**
 * Returns the inner HTML of one subtask list item with edit and delete buttons.
 * @param {string} text - The subtask title
 * @returns {string} HTML string of the subtask item content
 */
export function getSubtaskItemTemplate(text) {
  return `
    <span class="subtask__text" data-action="edit-subtask">${escapeHtml(text)}</span>
    <div class="subtask__item-actions">
      <button class="subtask__btn" data-action="edit-subtask" type="button">
        <img class="subtask__btn-icon" src="./assets/icons/edit.svg" alt="Edit">
      </button>
      <div class="subtask__divider"></div>
      <button class="subtask__btn" data-action="remove-subtask" type="button">
        <img class="subtask__btn-icon" src="./assets/icons/delete.svg" alt="Delete">
      </button>
    </div>
  `;
}

/**
 * Returns the HTML of one attachment thumbnail in the preview list.
 * @param {{name: string, base64: string}} attachment - The compressed image
 * @param {number} index - The position of the image in the attachments array
 * @returns {string} HTML string of the list item
 */
export function getAttachmentItemTemplate(attachment, index) {
  return `
    <li class="attachments__item">
      <button class="attachments__open" type="button" data-action="open-edit-viewer" data-index="${index}" aria-label="Open ${escapeHtml(attachment.name)}">
        <img class="attachments__thumb" src="${escapeHtml(attachment.base64)}" alt="">
      </button>
      <button class="attachments__remove" type="button" data-action="remove-attachment" data-index="${index}" aria-label="Remove ${escapeHtml(attachment.name)}">
        <img class="attachments__remove-icon" src="./assets/icons/delete.svg" alt="">
      </button>
      <span class="attachments__name">${escapeHtml(attachment.name)}</span>
    </li>
  `;
}
