
import { loadTasks, saveTasks } from "./storage.js";

import { setupTaskForm } from "./task-form.js";

import { renderTasks } from "./task-render.js";

import { setupTaskActions } from "./task-actions.js";

import { updateStats } from "./task-stats.js";

// Carregar tarefas guardadas
let tasks = loadTasks();

// Actualizar a interface
function refreshApp() {
    renderTasks(tasks);
    updateStats(tasks);
}

// Adicionar tarefa
function addTask(task) {
    tasks.push(task);

    saveTasks(tasks);
    refreshApp();
}

// Concluir ou reabrir tarefa
function toggleTask(taskId) {
    tasks = tasks.map(function(task) {
        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks(tasks);
    refreshApp();
}

// Remover tarefa
function deleteTask(taskId) {
    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    saveTasks(tasks);
    refreshApp();
}

// Configurar os módulos
setupTaskForm(addTask);

setupTaskActions(toggleTask, deleteTask);

// Mostrar os dados iniciais
refreshApp();
