import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static targets = ["output"];

    connect() {
        console.log("StateDisplayController connected");
        this.refresh();
        
        // Listen for task creation events
        this.element.addEventListener("task-form:taskCreated", () => {
            this.refresh();
        });
    }

    refresh() {
        try {
            // Get current state from JssStore
            const state = {
                app: {
                    name: window.JssStore.app.name,
                    version: window.JssStore.app.version
                },
                tasks: {
                    list: window.JssStore.tasks.list || [],
                    newTask: window.JssStore.tasks.newTask || {}
                },
                metadata: {
                    totalTasks: (window.JssStore.tasks.list || []).length,
                    completedTasks: (window.JssStore.tasks.list || []).filter(t => t.completed).length,
                    lastUpdated: new Date().toISOString()
                }
            };

            // Format for display
            const formattedState = JSON.stringify(state, null, 2);
            
            if (this.hasOutputTarget) {
                this.outputTarget.textContent = formattedState;
            }
            
            console.log("State refreshed:", state);
            
        } catch (error) {
            console.error("Error refreshing state:", error);
            if (this.hasOutputTarget) {
                this.outputTarget.textContent = `Error loading state: ${error.message}`;
            }
        }
    }

    // Method to demonstrate JssStore utility methods
    demonstrateStoreUtilities() {
        console.log("=== JssStore Utility Methods Demo ===");
        
        // Check if paths exist
        console.log("Has tasks.list:", window.JssStore.has('tasks.list'));
        console.log("Has nonexistent.path:", window.JssStore.has('nonexistent.path'));
        
        // Get all keys
        console.log("All store keys:", window.JssStore.keys());
        
        // Find tasks with high priority
        const highPriorityTasks = window.JssStore.find((value, path) => {
            return value && typeof value === 'object' && value.priority === 'high';
        });
        console.log("High priority tasks:", highPriorityTasks);
        
        // Get metadata
        const tasksMetadata = window.JssStore.getMetadata('tasks.list');
        console.log("Tasks list metadata:", tasksMetadata);
        
        // Serialize store
        const serialized = window.JssStore.toJSON();
        console.log("Serialized store:", serialized);
    }
}