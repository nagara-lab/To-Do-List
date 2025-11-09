document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const dueDateInput = document.getElementById('due-date');
    const prioritySelect = document.getElementById('priority-select');
    const submitBtn = document.getElementById('submit-task');
    const todoList = document.getElementById('todo-list');
    const doneList = document.getElementById('done-list');
    const deleteAllTodoBtn = document.getElementById('delete-all-todo');
    const deleteAllDoneBtn = document.getElementById('delete-all-done');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function renderTasks() {
        todoList.innerHTML = '';
        doneList.innerHTML = '';

        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.classList.add('task-item');
            if (task.done) {
                li.classList.add('done');
            }
            li.setAttribute('data-id', index);

            li.innerHTML = `
                <div class="task-details">
                    <span class="task-text">${task.text}</span>
                    <span class="task-meta">Due: ${task.dueDate || 'N/A'} | Priority: <span class="priority-${task.priority.toLowerCase()}">${task.priority}</span></span>
                </div>
                <div class="action-btns">
                    ${!task.done ? `<button class="action-btn done-btn" onclick="toggleDone(${index})">Done</button>` : ''}
                    <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
                </div>
            `;

            if (task.done) {
                doneList.appendChild(li);
            } else {
                todoList.appendChild(li);
            }
        });
    }

    function addTask() {
        const text = taskInput.value.trim();
        const dueDate = dueDateInput.value;
        const priority = prioritySelect.value;

        if (text === '') {
            alert('Please enter a task.');
            return;
        }

        const newTask = {
            text,
            dueDate,
            priority,
            done: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        dueDateInput.value = '';
        prioritySelect.value = 'Low';
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    window.toggleDone = function(index) {
        tasks[index].done = !tasks[index].done;
        saveTasks();
        renderTasks();
    };

    window.deleteTask = function(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    function deleteAllTodo() {
        tasks = tasks.filter(task => task.done);
        saveTasks();
        renderTasks();
    }

    function deleteAllDone() {
        tasks = tasks.filter(task => !task.done);
        saveTasks();
        renderTasks();
    }

    submitBtn.addEventListener('click', addTask);
    deleteAllTodoBtn.addEventListener('click', deleteAllTodo);
    deleteAllDoneBtn.addEventListener('click', deleteAllDone);

    renderTasks();
});

function updateClock() {
    const now = new Date();
    const formattedDateTime = now.toLocaleString(); 
    document.getElementById('live-clock').textContent = formattedDateTime;
}

updateClock(); 
setInterval(updateClock, 1000);