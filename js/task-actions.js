
export function setupTaskActions(onToggleTask, onDeleteTask) {
    const taskList = document.getElementById("task-list");

    taskList.addEventListener("click", function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const taskId = button.dataset.id;
        const action = button.dataset.action;

        if (action === "toggle") {
            onToggleTask(taskId);
        }

        if (action === "delete") {
            const confirmation = confirm(
                "Tem a certeza que deseja remover esta tarefa?"
            );

            if (confirmation) {
                onDeleteTask(taskId);
            }
        }

    });
}
