const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${taskText}</span>
            <button class="editButton" onClick="editTask(this)">Editar<button>
            <button class="delButton" onClick="delTask(this)">Remover</button>
        `;
        taskList.appendChild(li);
        taskInput.value = "";
    }

}

function editTask(button) {
    const li = button.parentElement;
    const span = li.querySelector("span");
    const newText = prompt("Edite a tarefa:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText.trim();
    }
}

function delTask(button) {
    const li = button.parentElement;
    taskList.removeChild(li);
}