const inputTarea = document.getElementById("task-input");
const botonAgregar = document.getElementById("add-task-btn");
const listaTareas = document.getElementById("task-list");

function saveTasks() {
    const tareas = [];
    document.querySelectorAll('.task-item').forEach(li => {
        const texto = li.childNodes[0].nodeValue.trim();
        tareas.push(texto);
    });
    localStorage.setItem('tasks', JSON.stringify(tareas));
}


function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Eliminar';

    deleteBtn.addEventListener('click', function() {
        listaTareas.removeChild(li);
        saveTasks();
    });

    li.appendChild(deleteBtn);
    listaTareas.appendChild(li);
    saveTasks();
}


botonAgregar.addEventListener('click', function() {
    const texto = inputTarea.value.trim();
    if (texto !== "") {
        createTaskElement(texto);
        inputTarea.value = "";
    }
});

function loadTasks() {
    const tareasGuardadas = localStorage.getItem('tasks');
    if (tareasGuardadas) {
        const tareas = JSON.parse(tareasGuardadas);
        tareas.forEach(tarea => {
            createTaskElement(tarea);
        });
    }
}

loadTasks();

