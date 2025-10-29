/**
 * TaskForm Component (JavaScript version)
 * 
 * A JavaScript component that generates the task form HTML with SHACL validation.
 * This is the JavaScript version of the TypeScript component for browser compatibility.
 */

export class TaskForm {
  constructor(config = {}) {
    this.config = {
      controllerId: 'task-form',
      showTitle: true,
      showDescription: true,
      titlePlaceholder: 'Enter task title',
      descriptionPlaceholder: 'Task description',
      ...config
    };

    this.fields = this.initializeFields();
  }

  initializeFields() {
    const fields = [];

    if (this.config.showTitle) {
      fields.push({
        name: 'title',
        label: 'Task Title *',
        type: 'text',
        required: true,
        placeholder: this.config.titlePlaceholder,
        target: 'title',
        errorTarget: 'titleError'
      });
    }

    if (this.config.showDescription) {
      fields.push({
        name: 'description',
        label: 'Description',
        type: 'textarea',
        required: false,
        placeholder: this.config.descriptionPlaceholder,
        target: 'description'
      });
    }

    fields.push({
      name: 'priority',
      label: 'Priority *',
      type: 'select',
      required: true,
      target: 'priority',
      errorTarget: 'priorityError',
      options: [
        { value: '', label: 'Select priority' },
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' }
      ]
    });

    fields.push({
      name: 'dueDate',
      label: 'Due Date',
      type: 'date',
      required: false,
      target: 'dueDate'
    });

    return fields;
  }

  /**
   * Renders a form field based on its configuration
   */
  renderField(field) {
    const { name, label, type, required, placeholder, target, errorTarget, options } = field;
    const targetAttr = `data-${this.config.controllerId}-target="${target}"`;
    const errorTargetAttr = errorTarget ? `data-${this.config.controllerId}-target="${errorTarget}"` : '';

    let inputHtml = '';

    switch (type) {
      case 'text':
        inputHtml = `<input type="text" id="${name}" ${targetAttr} placeholder="${placeholder || ''}" />`;
        break;

      case 'textarea':
        inputHtml = `<textarea id="${name}" ${targetAttr} placeholder="${placeholder || ''}"></textarea>`;
        break;

      case 'select':
        const optionsHtml = options?.map(opt => 
          `<option value="${opt.value}">${opt.label}</option>`
        ).join('') || '';
        inputHtml = `<select id="${name}" ${targetAttr}>${optionsHtml}</select>`;
        break;

      case 'date':
        inputHtml = `<input type="date" id="${name}" ${targetAttr} />`;
        break;
    }

    const errorHtml = errorTarget ? 
      `<div class="validation-error" ${errorTargetAttr}></div>` : '';

    return `
      <div class="form-group">
        <label for="${name}">${label}</label>
        ${inputHtml}
        ${errorHtml}
      </div>
    `;
  }

  /**
   * Renders the complete form buttons
   */
  renderButtons() {
    const controllerId = this.config.controllerId;
    return `
      <button data-action="click->${controllerId}#validateAndSubmit">Create Task</button>
      <button type="button" class="secondary" data-action="click->${controllerId}#clear">Clear</button>
    `;
  }

  /**
   * Renders the complete task form HTML
   */
  render() {
    const fieldsHtml = this.fields.map(field => this.renderField(field)).join('');
    const buttonsHtml = this.renderButtons();
    const controllerId = this.config.controllerId;

    return `
      <div data-controller="${controllerId}">
        ${fieldsHtml}
        ${buttonsHtml}
      </div>
    `;
  }

  /**
   * Renders the form with a wrapper section
   */
  renderWithSection(title = '📋 JSS Validation Demo', description = 'Create a task with SHACL validation:') {
    return `
      <div class="demo-section">
        <h2>${title}</h2>
        <p>${description}</p>
        ${this.render()}
        <div data-${this.config.controllerId}-target="successMessage" style="display: none;" class="success-message"></div>
      </div>
    `;
  }

  /**
   * Static method to create and render a basic task form
   */
  static create(config) {
    const form = new TaskForm(config);
    return form.render();
  }

  /**
   * Static method to create and render a task form with section wrapper
   */
  static createWithSection(title, description, config) {
    const form = new TaskForm(config);
    return form.renderWithSection(title, description);
  }

  /**
   * Get field configuration for external use
   */
  getFields() {
    return [...this.fields];
  }

  /**
   * Get form configuration
   */
  getConfig() {
    return { ...this.config };
  }

  /**
   * Update field configuration
   */
  updateField(fieldName, updates) {
    const fieldIndex = this.fields.findIndex(f => f.name === fieldName);
    if (fieldIndex !== -1) {
      this.fields[fieldIndex] = { ...this.fields[fieldIndex], ...updates };
    }
  }

  /**
   * Add a new field to the form
   */
  addField(field) {
    this.fields.push(field);
  }

  /**
   * Remove a field from the form
   */
  removeField(fieldName) {
    this.fields = this.fields.filter(f => f.name !== fieldName);
  }
}

// Export for use in other modules
export default TaskForm;