
export function renderTasks(tasks) {
    const taskList = document.getElementById("task-list");
    const emptyState = document.getElementById("empty-state");

    taskList.innerHTML = "";

    emptyState.hidden = tasks.length > 0;

    tasks.forEach(function(task) {
        const li = document.createElement("li");
        li.className = task.completed
            ? "task-item completed"
            : "task-item";

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "Sem descrição.";

        const date = document.createElement("small");
        date.textContent = "Criada em: " +
            new Date(task.createdAt).toLocaleDateString("pt-PT");

        info.append(title, description, date);

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const toggleButton = document.createElement("button");
        toggleButton.className = "toggle-btn";
        toggleButton.dataset.action = "toggle";
        toggleButton.dataset.id = task.id;
        toggleButton.textContent = task.completed
            ? "Reabrir"
            : "Concluir";

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;
        deleteButton.textContent = "Remover";

        buttons.append(toggleButton, deleteButton);

        li.append(info, buttons);
        taskList.appendChild(li);
    });
}
