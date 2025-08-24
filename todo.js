document.addEventListener('DOMContentLoaded', () => {
    const newTaskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Load tasks from localStorage
    const loadTasks = () => {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => renderTask(task));
    };

    // Save tasks to localStorage
    const saveTasks = () => {
        const tasks = [];
        document.querySelectorAll('.task-item').forEach(item => {
            tasks.push({
                text: item.querySelector('span').textContent,
                completed: item.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTask = (task) => {
        const listItem = document.createElement('li');
        listItem.classList.add('task-item');
        if (task.completed) {
            listItem.classList.add('completed');
        }

        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'x';
        removeBtn.classList.add('remove-btn');

        listItem.appendChild(taskText);
        listItem.appendChild(removeBtn);
        taskList.appendChild(listItem);
    };

    const addTask = () => {
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            renderTask({ text: taskText, completed: false });
            saveTasks();
            newTaskInput.value = '';
        }
    };

    // Event Listeners
    addTaskBtn.addEventListener('click', addTask);
    newTaskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', (e) => {
        // Handle task removal
        if (e.target.classList.contains('remove-btn')) {
            e.target.closest('.task-item').remove();
            saveTasks();
        }
        // Handle task completion
        if (e.target.tagName === 'SPAN') {
            e.target.closest('.task-item').classList.toggle('completed');
            saveTasks();
        }
    });

    loadTasks();
});