import { Application } from "@hotwired/stimulus";
import TaskFormController from "./controllers/task-form-controller.js";
import StateDisplayController from "./controllers/state-display-controller.js";
import TaskListController from "./controllers/task-list-controller.js";

// Start Stimulus application
const application = Application.start();

// Register controllers
application.register("task-form", TaskFormController);
application.register("state-display", StateDisplayController);
application.register("task-list", TaskListController);

// Make application globally available for debugging
window.Stimulus = application;

console.log("🚀 JSS Demo App initialized!");
console.log("Available controllers:", ["task-form", "state-display", "task-list"]);

// Demo initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log("=== JSS Demo App Started ===");
    console.log("JSS:", window.Jss);
    console.log("JssStore:", window.JssStore);
    console.log("Stimulus:", window.Stimulus);
    
    // Task form will be rendered by the Stimulus controller with Juris component
    
    // Initialize some demo data
    console.log("Initial store state:", window.JssStore.toJSON());
    
    // Set up global event listeners for cross-controller communication
    document.addEventListener('task-deleted', (event) => {
        // Refresh state display when tasks are deleted
        const stateController = document.querySelector('[data-controller="state-display"]');
        if (stateController && stateController.controller) {
            stateController.controller.refresh();
        }
    });
});