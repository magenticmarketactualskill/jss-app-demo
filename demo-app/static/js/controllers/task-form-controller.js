import { Controller } from "@hotwired/stimulus";
import { TaskFormComponent } from "../components/task-form.js";

export default class extends Controller {
    static targets = ["title", "description", "priority", "dueDate", "titleError", "priorityError", "successMessage"];
    static values = { 
        renderComponent: Boolean,
        jssStatePath: String,
        shaclUrl: String
    };

    async connect() {
        console.log("TaskFormController connected");
        
        // Render Juris component if requested
        if (this.renderComponentValue) {
            this.renderJurisComponent();
        }
        
        // Initialize JSS for task validation
        try {
            const shaclUrl = this.shaclUrlValue || './task-shape.ttl';
            this.TaskJss = await window.Jss.create(shaclUrl);
            console.log("Task JSS initialized");
        } catch (error) {
            console.error("Failed to initialize Task JSS:", error);
        }
    }

    renderJurisComponent() {
        try {
            const props = {
                controllerId: 'task-form',
                jssStatePath: this.jssStatePathValue || 'tasks.newTask',
                shaclUrl: this.shaclUrlValue || './task-shape.ttl'
            };

            const context = {
                getState: (path, defaultValue) => {
                    try {
                        return window.JssStore[path] || defaultValue;
                    } catch {
                        return defaultValue;
                    }
                },
                setState: (path, value) => {
                    try {
                        window.JssStore[path](value);
                    } catch (error) {
                        console.error('Failed to set state:', error);
                    }
                }
            };

            // Render the Juris component
            const componentHtml = TaskFormComponent(props, context);
            const sectionHtml = `
                <div class="demo-section">
                    <h2>📋 JSS Validation Demo</h2>
                    <p>Create a task with SHACL validation:</p>
                    ${componentHtml}
                </div>
            `;
            
            this.element.innerHTML = sectionHtml;
            console.log("✅ TaskForm Juris component rendered");
            
        } catch (error) {
            console.error("Failed to render Juris component:", error);
            // Fallback to basic HTML
            this.element.innerHTML = `
                <div class="demo-section">
                    <h2>📋 JSS Validation Demo</h2>
                    <p>Create a task with SHACL validation:</p>
                    <div class="error">Failed to render component: ${error.message}</div>
                </div>
            `;
        }
    }

    async validateAndSubmit() {
        this.clearErrors();
        
        const formData = {
            title: this.titleTarget.value.trim(),
            description: this.descriptionTarget.value.trim(),
            priority: this.priorityTarget.value,
            dueDate: this.dueDateTarget.value || undefined,
            completed: false,
            createdAt: new Date().toISOString()
        };

        try {
            // Validate using JSS
            const validationResult = this.TaskJss.validate(formData);
            
            if (!validationResult.conforms) {
                this.displayValidationErrors(validationResult.results);
                return;
            }

            // Create validated task
            const validatedTask = this.TaskJss.to_jss(formData);
            
            // Add unique ID
            validatedTask.id = crypto.randomUUID();
            
            // Store in JssStore
            const currentTasks = window.JssStore.tasks.list || [];
            currentTasks.push(validatedTask);
            window.JssStore.tasks.list(currentTasks);
            
            // Show success message
            this.showSuccess(`Task "${validatedTask.title}" created successfully!`);
            
            // Clear form
            this.clear();
            
            // Dispatch custom event for other controllers
            this.dispatch("taskCreated", { detail: { task: validatedTask } });
            
        } catch (error) {
            console.error("Validation error:", error);
            this.showError(error.message);
        }
    }

    clear() {
        this.titleTarget.value = '';
        this.descriptionTarget.value = '';
        this.priorityTarget.value = '';
        this.dueDateTarget.value = '';
        this.clearErrors();
        this.hideSuccess();
    }

    displayValidationErrors(errors) {
        errors.forEach(error => {
            const errorTarget = this[`${error.path}ErrorTarget`];
            if (errorTarget) {
                errorTarget.textContent = error.message;
                errorTarget.style.display = 'block';
            }
        });
    }

    clearErrors() {
        if (this.hasTitleErrorTarget) {
            this.titleErrorTarget.textContent = '';
            this.titleErrorTarget.style.display = 'none';
        }
        if (this.hasPriorityErrorTarget) {
            this.priorityErrorTarget.textContent = '';
            this.priorityErrorTarget.style.display = 'none';
        }
    }

    showSuccess(message) {
        if (this.hasSuccessMessageTarget) {
            this.successMessageTarget.textContent = message;
            this.successMessageTarget.style.display = 'block';
            
            // Hide after 3 seconds
            setTimeout(() => this.hideSuccess(), 3000);
        }
    }

    hideSuccess() {
        if (this.hasSuccessMessageTarget) {
            this.successMessageTarget.style.display = 'none';
        }
    }

    showError(message) {
        // For demo purposes, just log to console
        // In a real app, you'd show this in the UI
        console.error("Form error:", message);
    }
}