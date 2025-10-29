/**
 * TaskForm Component Usage Examples
 * 
 * This file demonstrates various ways to use the TaskForm component
 */

import TaskForm from './task-form.js';

// Example 1: Basic usage
export function createBasicTaskForm() {
    const form = new TaskForm();
    return form.render();
}

// Example 2: Custom configuration
export function createCustomTaskForm() {
    const form = new TaskForm({
        controllerId: 'custom-task-form',
        titlePlaceholder: 'What needs to be done?',
        descriptionPlaceholder: 'Add more details...',
        showDescription: true
    });
    return form.render();
}

// Example 3: Minimal form (title and priority only)
export function createMinimalTaskForm() {
    const form = new TaskForm({
        showDescription: false,
        titlePlaceholder: 'Quick task...'
    });
    return form.render();
}

// Example 4: Form with section wrapper
export function createTaskFormWithSection() {
    return TaskForm.createWithSection(
        '✨ Create New Task',
        'Fill out the form below to add a new task to your list:'
    );
}

// Example 5: Dynamic form modification
export function createDynamicTaskForm() {
    const form = new TaskForm();
    
    // Add a custom field
    form.addField({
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
    form.updateField('title', {
        placeholder: 'Enter a descriptive task title...'
    });
    
    return form.render();
}

// Example 6: Multiple forms with different configurations
export function createMultipleForms() {
    const quickForm = new TaskForm({
        controllerId: 'quick-task-form',
        showDescription: false,
        titlePlaceholder: 'Quick task...'
    });
    
    const detailedForm = new TaskForm({
        controllerId: 'detailed-task-form',
        titlePlaceholder: 'Detailed task title...',
        descriptionPlaceholder: 'Provide comprehensive details...'
    });
    
    return `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
                <h3>Quick Task</h3>
                ${quickForm.render()}
            </div>
            <div>
                <h3>Detailed Task</h3>
                ${detailedForm.render()}
            </div>
        </div>
    `;
}

// Example 7: Form inspection and debugging
export function inspectTaskForm() {
    const form = new TaskForm();
    
    console.log('Form Configuration:', form.getConfig());
    console.log('Form Fields:', form.getFields());
    
    // Log field details
    form.getFields().forEach(field => {
        console.log(`Field: ${field.name}`, {
            label: field.label,
            type: field.type,
            required: field.required,
            target: field.target
        });
    });
    
    return form.render();
}

// Example 8: Conditional form rendering
export function createConditionalTaskForm(userRole = 'user') {
    const config = {
        showDescription: userRole === 'admin' || userRole === 'manager'
    };
    
    const form = new TaskForm(config);
    
    // Add role-specific fields
    if (userRole === 'admin') {
        form.addField({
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
    
    return form.renderWithSection(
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
    window.TaskFormExamples = {
        createBasicTaskForm,
        createCustomTaskForm,
        createMinimalTaskForm,
        createTaskFormWithSection,
        createDynamicTaskForm,
        createMultipleForms,
        inspectTaskForm,
        createConditionalTaskForm,
        renderExamples
    };
}