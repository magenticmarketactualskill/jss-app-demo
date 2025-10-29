import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static targets = ["title", "description", "priority", "dueDate", "titleError", "priorityError", "successMessage"];

    async connect() {
        console.log("TaskFormController connected");
        
        // Initialize JSS for task validation
        try {
            this.TaskJss = await window.Jss.create('./task-shape.ttl');
            console.log("Task JSS initialized");
        } catch (error) {
            console.error("Failed to initialize Task JSS:", error);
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