
export function setupTaskForm(onAddTask) {
    const form = document.getElementById("task-form");
    const titleInput = document.getElementById("task-title");
    const descriptionInput = document.getElementById("task-description");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();

        if (!title) {
            alert("Introduza o nome da tarefa.");
            return;
        }

        const task = {
            id: crypto.randomUUID(),
            title: title,
            description: description,
            completed: false,
            createdAt: new Date().toISOString()
        };

        onAddTask(task);

        form.reset();
        titleInput.focus();
    });
}
