// 1. Initialize Task Array
let tasks = [];

const taskForm = document.getElementById('taskForm');
const taskContainer = document.getElementById('taskmanager');

// 2. Add Task Function
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('taskName').value;
    const priorityInput = document.getElementById('taskPriority').value;
    const importantInput = document.getElementById('isImportant').checked;

    // Prevent invalid input (Non-functional requirement)
    if (nameInput.trim() === "") return;

    // Create Task Object based on assignment schema
    const newTask = {
        id: Date.now(),
        name: nameInput,
        priority: priorityInput,
        isImportant: importantInput,
        isCompleted: false,
        date: new Date().toLocaleDateString()
    };

    tasks.push(newTask);
    updateUI();
    taskForm.reset();
});

// 3. Update DOM Function
function updateUI() {
    taskContainer.innerHTML = ''; // Clear current display

    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';
        
        // Conditional Styling: Important tasks in red
        if (task.isImportant) {
            taskDiv.style.color = "red";
            taskDiv.style.fontWeight = "bold";
        }
        
        // Conditional Styling: Priority Colors & Completed tasks
        if (task.priority === "High") {
            taskDiv.style.borderColor = "#d9534f"; // Red accent border
            taskDiv.style.backgroundColor = "#fdf2f2"; // Light red background tint
        } else if (task.priority === "Medium") {
            taskDiv.style.borderColor = "#f0ad4e"; // Amber/Orange border
            taskDiv.style.backgroundColor = "#fdf9f2"; // Light amber background
        }

        if (task.isCompleted) {
            taskDiv.style.textDecoration = "line-through";
            taskDiv.style.opacity = "0.6";
        }

        taskDiv.innerHTML = `
            <div>
                <strong>${task.name}</strong> 
                <em>(${task.priority} Priority)</em> - <small>${task.date}</small>
            </div>
            <div>
                <button onclick="toggleComplete(${task.id})">Done</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        
        taskContainer.appendChild(taskDiv);
    });

    // Console Logging Requirement (Rubric 5.2)
    console.log(JSON.stringify(tasks));
}

// 4. Action Functions
window.toggleComplete = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) task.isCompleted = !task.isCompleted;
    updateUI();
};

window.deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    updateUI();
};