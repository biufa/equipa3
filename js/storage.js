
const STORAGE_KEY = "taskmanager_tasks";

export function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
        console.error("Erro ao carregar tarefas:", error);
        return [];
    }
}

export function saveTasks(tasks) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(tasks)
        );
    } catch (error) {
        console.error("Erro ao guardar tarefas:", error);
        alert("Não foi possível guardar as tarefas.");
    }
}
