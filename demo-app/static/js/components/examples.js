/**
 * TaskForm Juris Component Usage Examples
 * 
 * This file demonstrates various ways to use the TaskForm Juris component
 */

import TaskFormJurisComponent, { TaskFormComponent } from './task-form.js';

// Example 1: Basic usage with Juris component
export function createBasicTaskForm() {
    return TaskFormComponent();
}

// Example 2: Custom configuration with Juris component
export function createCustomTaskForm() {
    const props = {
        controllerId: 'custom-task-form',
        titlePlaceholder: 'What needs to be done?',
        descriptionPlaceholder: 'Add more details...',
        showDescription: true,
        jssStatePath: 'tasks.custom',
        shaclUrl: './task-shape.ttl'
    };
    
    const context = {
        getState: (path, defaultValue) => defaultValue,
        setState: (path, value) => console.log('Set state:', path, value)
    };
    
    return TaskFormComponent(props, context);
}

// Example 3: Minimal form (title and priority only)
export function createMinimalTaskForm() {
    const props = {
        showDescription: false,
        titlePlaceholder: 'Quick task...',
        jssStatePath: 'tasks.quick'
    };
    return TaskFormComponent(props);
}

// Example 4: Form with section wrapper
export function createTaskFormWithSection() {
    return TaskFormJurisComponent.createWithSection(
        '✨ Create New Task',
        'Fill out the form below to add a new task to your list:',
        { jssStatePath: 'tasks.newWithSection' }
    );
}

// Example 5: Dynamic form modification
export function createDynamicTaskForm() {
    const component = new TaskFormJurisComponent({
        jssStatePath: 'tasks.dynamic'
    });
    
    // Add a custom field
    component.addField({
        name: 'category',
        label: 'Category',
        type: 'select',
        required: false,
        target: 'category',
        options: [
            { value: '', label: 'Select category' },
            { value: 'work', label: 'Work' },
            { value: 'personal', label: 'Personal' },
            { value: 'shopping', label: 'Shopping' },
            { value: 'health', label: 'Health' }
        ]
    });
    
    // Update existing field
    component.updateField('title', {
        placeholder: 'Enter a descriptive task title...'
    });
    
    return component.render();
}

// Example 6: Multiple forms with different configurations
export function createMultipleForms() {
    const quickFormHtml = TaskFormComponent({
        controllerId: 'quick-task-form',
        showDescription: false,
        titlePlaceholder: 'Quick task...',
        jssStatePath: 'tasks.quick'
    });
    
    const detailedFormHtml = TaskFormComponent({
        controllerId: 'detailed-task-form',
        titlePlaceholder: 'Detailed task title...',
        descriptionPlaceholder: 'Provide comprehensive details...',
        jssStatePath: 'tasks.detailed'
    });
    
    return `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
                <h3>Quick Task</h3>
                ${quickFormHtml}
            </div>
            <div>
                <h3>Detailed Task</h3>
                ${detailedFormHtml}
            </div>
        </div>
    `;
}

// Example 7: Form inspection and debugging
export function inspectTaskForm() {
    const component = new TaskFormJurisComponent({ jssStatePath: 'tasks.inspect' });
    
    console.log('Form Props:', component.getProps());
    console.log('Form Context:', component.getContext());
    console.log('Form Fields:', component.getFields());
    
    // Log field details
    component.getFields().forEach(field => {
        console.log(`Field: ${field.name}`, {
            label: field.label,
            type: field.type,
            required: field.required,
            target: field.target
        });
    });
    
    return component.render();
}

// Example 8: Conditional form rendering
export function createConditionalTaskForm(userRole = 'user') {
    const props = {
        showDescription: userRole === 'admin' || userRole === 'manager',
        jssStatePath: `tasks.${userRole}`
    };
    
    const component = new TaskFormJurisComponent(props);
    
    // Add role-specific fields
    if (userRole === 'admin') {
        component.addField({
            name: 'assignee',
            label: 'Assign To',
            type: 'select',
            required: false,
            target: 'assignee',
            options: [
                { value: '', label: 'Assign to someone...' },
                { value: 'john', label: 'John Doe' },
                { value: 'jane', label: 'Jane Smith' },
                { value: 'bob', label: 'Bob Johnson' }
            ]
        });
    }
    
    return component.renderWithSection(
        `📋 Task Form (${userRole})`,
        `Create a new task with ${userRole} permissions:`
    );
}

// Example usage in DOM
export function renderExamples() {
    const examples = [
        { title: 'Basic Form', html: createBasicTaskForm() },
        { title: 'Custom Form', html: createCustomTaskForm() },
        { title: 'Minimal Form', html: createMinimalTaskForm() },
        { title: 'Form with Section', html: createTaskFormWithSection() },
        { title: 'Dynamic Form', html: createDynamicTaskForm() },
        { title: 'Multiple Forms', html: createMultipleForms() },
        { title: 'Admin Form', html: createConditionalTaskForm('admin') },
        { title: 'User Form', html: createConditionalTaskForm('user') }
    ];
    
    return examples.map(example => `
        <div class="demo-section">
            <h3>${example.title}</h3>
            ${example.html}
        </div>
    `).join('');
}

// Make examples available globally for testing
if (typeof window !== 'undefined') {
    window.TaskFormJurisExamples = {
        createBasicTaskForm,
        createCustomTaskForm,
        createMinimalTaskForm,
        createTaskFormWithSection,
        createDynamicTaskForm,
        createMultipleForms,
        inspectTaskForm,
        createConditionalTaskForm,
        renderExamples,
        TaskFormComponent,
        TaskFormJurisComponent
    };
}