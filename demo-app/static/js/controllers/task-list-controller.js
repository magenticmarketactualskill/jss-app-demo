import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
    static targets = ["container"];

    connect() {
        console.log("TaskListController connected");
        this.render();
        
        // Listen for task creation events
        document.addEventListener("task-form:taskCreated", () => {
            this.render();
        });
    }

    render() {
        try {
            const tasks = window.JssStore.tasks.list || [];
            
            if (tasks.length === 0) {
                this.containerTarget.innerHTML = `
                    <p style="text-align: center; color: #666; font-style: italic;">
                        No tasks yet. Create your first task above!
                    </p>
                `;
                return;
            }

            const tasksHtml = tasks.map(task => this.renderTask(task)).join('');
            
            this.containerTarget.innerHTML = `
                <div style="margin-bottom: 15px;">
                    <strong>Total Tasks:</strong> ${tasks.length} | 
                    <strong>Completed:</strong> ${tasks.filter(t => t.completed).length} |
                    <strong>Pending:</strong> ${tasks.filter(t => !t.completed).length}
                </div>
                ${tasksHtml}
            `;
            
        } catch (error) {
            console.error("Error rendering tasks:", error);
            this.containerTarget.innerHTML = `<p style="color: red;">Error loading tasks: ${error.message}</p>`;
        }
    }

    renderTask(task) {
        const priorityColors = {
            low: '#28a745',
            medium: '#ffc107', 
            high: '#dc3545'
        };

        const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date';
        const createdAt = task.createdAt ? new Date(task.createdAt).toLocaleString() : 'Unknown';

        return `
            <div class="task-item ${task.completed ? 'completed' : ''}" data-task-id="${task.id}">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px;">
                    <h4 style="margin: 0; ${task.completed ? 'text-decoration: line-through;' : ''}">${this.escapeHtml(task.title)}</h4>
                    <span style="background: ${priorityColors[task.priority]}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px; text-transform: uppercase;">
                        ${task.priority}
                    </span>
                </div>
                
                ${task.description ? `<p style="margin: 5px 0; color: #666;">${this.escapeHtml(task.description)}</p>` : ''}
                
                <div style="font-size: 12px; color: #888; margin-top: 10px;">
                    <div><strong>Due:</strong> ${dueDate}</div>
                    <div><strong>Created:</strong> ${createdAt}</div>
                </div>
                
                <div style="margin-top: 10px;">
                    <button 
                        onclick="taskListController.toggleComplete('${task.id}')"
                        style="font-size: 12px; padding: 5px 10px; margin-right: 5px; ${task.completed ? 'background: #6c757d;' : 'background: #28a745;'}"
                    >
                        ${task.completed ? 'Mark Incomplete' : 'Mark Complete'}
                    </button>
                    <button 
                        onclick="taskListController.deleteTask('${task.id}')"
                        style="font-size: 12px; padding: 5px 10px; background: #dc3545;"
                    >
                        Delete
                    </button>
                </div>
            </div>
        `;
    }

    toggleComplete(taskId) {
        try {
            const tasks = window.JssStore.tasks.list || [];
            const taskIndex = tasks.findIndex(t => t.id === taskId);
            
            if (taskIndex !== -1) {
                tasks[taskIndex].completed = !tasks[taskIndex].completed;
                window.JssStore.tasks.list(tasks);
                this.render();
                
                console.log(`Task ${taskId} completion toggled`);
            }
        } catch (error) {
            console.error("Error toggling task completion:", error);
        }
    }

    deleteTask(taskId) {
        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            const tasks = window.JssStore.tasks.list || [];
            const filteredTasks = tasks.filter(t => t.id !== taskId);
            
            window.JssStore.tasks.list(filteredTasks);
            this.render();
            
            // Trigger state refresh
            document.dispatchEvent(new CustomEvent('task-deleted', { detail: { taskId } }));
            
            console.log(`Task ${taskId} deleted`);
        } catch (error) {
            console.error("Error deleting task:", error);
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Make controller globally available for onclick handlers
window.taskListController = new (class extends Controller {
    toggleComplete(taskId) {
        const controller = document.querySelector('[data-controller="task-list"]')?.controller;
        if (controller) {
            controller.toggleComplete(taskId);
        }
    }

    deleteTask(taskId) {
        const controller = document.querySelector('[data-controller="task-list"]')?.controller;
        if (controller) {
            controller.deleteTask(taskId);
        }
    }
})();