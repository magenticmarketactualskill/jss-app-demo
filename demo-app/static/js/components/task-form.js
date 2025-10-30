/**
 * TaskForm Juris Component (JavaScript version)
 * 
 * A JavaScript Juris component that generates the task form HTML with SHACL validation.
 * This follows the Juris component pattern and integrates with Stimulus controllers.
 */

export class TaskFormJurisComponent {
  constructor(props = {}, context = {}) {
    this.props = {
      controllerId: 'task-form',
      showTitle: true,
      showDescription: true,
      titlePlaceholder: 'Enter task title',
      descriptionPlaceholder: 'Task description',
      jssStatePath: 'tasks.newTask',
      shaclUrl: './task-shape.ttl',
      ...props
    };
    
    this.context = context;
    this.fields = this.initializeFields();
  }

  initializeFields() {
    const fields = [];

    if (this.props.showTitle) {
      fields.push({
        name: 'title',
        label: 'Task Title *',
        type: 'text',
        required: true,
        placeholder: this.props.titlePlaceholder,
        target: 'title',
        errorTarget: 'titleError'
      });
    }

    if (this.props.showDescription) {
      fields.push({
        name: 'description',
        label: 'Description',
        type: 'textarea',
        required: false,
        placeholder: this.props.descriptionPlaceholder,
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
    const targetAttr = `data-${this.props.controllerId}-target="${target}"`;
    const errorTargetAttr = errorTarget ? `data-${this.props.controllerId}-target="${errorTarget}"` : '';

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
    const controllerId = this.props.controllerId;
    return `
      <button data-action="click->${controllerId}#validateAndSubmit">Create Task</button>
      <button type="button" class="secondary" data-action="click->${controllerId}#clear">Clear</button>
    `;
  }

  /**
   * Renders the complete task form HTML (Juris component render method)
   */
  render() {
    const fieldsHtml = this.fields.map(field => this.renderField(field)).join('');
    const buttonsHtml = this.renderButtons();
    const controllerId = this.props.controllerId;
    const jssStatePath = this.props.jssStatePath;
    const shaclUrl = this.props.shaclUrl;

    return `
      <div 
        data-controller="${controllerId}"
        data-${controllerId}-jss-state-path-value="${jssStatePath}"
        data-${controllerId}-shacl-url-value="${shaclUrl}"
      >
        ${fieldsHtml}
        ${buttonsHtml}
        <div data-${controllerId}-target="successMessage" style="display: none;" class="success-message"></div>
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
      </div>
    `;
  }

  /**
   * Progressive enhancement method for existing DOM elements
   */
  enhance(element, context = {}) {
    this.context = { ...this.context, ...context };
    element.innerHTML = this.render();
  }

  /**
   * Static factory method to create a Juris component function
   */
  static createJurisComponent() {
    return (props = {}, context = {}) => {
      const component = new TaskFormJurisComponent(props, context);
      return component.render();
    };
  }

  /**
   * Static method to create and render a basic task form
   */
  static create(props) {
    const component = new TaskFormJurisComponent(props);
    return component.render();
  }

  /**
   * Static method to create and render a task form with section wrapper
   */
  static createWithSection(title, description, props) {
    const component = new TaskFormJurisComponent(props);
    return component.renderWithSection(title, description);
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
  getProps() {
    return { ...this.props };
  }

  /**
   * Get context
   */
  getContext() {
    return { ...this.context };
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

// Create the Juris component function
export const TaskFormComponent = TaskFormJurisComponent.createJurisComponent();

// Export for use in other modules
export default TaskFormJurisComponent;