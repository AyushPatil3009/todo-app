// First, we need to grab those HTML elements we just created.

// --- 1. DOM SELECTORS ---
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const paginationControls = document.getElementById("paginationControls"); // NEW

// --- 2. DATA STATE (The Brain) ---
let tasks = JSON.parse(localStorage.getItem("savedTasks")) || [];

// NEW: Pagination State
let currentPage = 1;
const tasksPerPage = 5;

// --- 3. LOGIC FUNCTIONS ---
const addTask = (taskText) => {
    if (taskText.trim() === "") 
    {
        alert("Please enter a task before adding!");
        return;
    }

    const newTask = {
        id: Date.now(),       
        text: taskText,       
        completed: false      
    };
    tasks.push(newTask);
    renderTasks(); 
};

const deleteTask = (taskId) => {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks(); 
};

const editTask = (taskId, newText) => {
    if (!newText || newText.trim() === "") return;

    tasks = tasks.map((task) => {
        if (task.id === taskId) {
            return { ...task, text: newText }; 
        }
        return task;
    });
    renderTasks(); 
};


const toggleTask = (taskId) => {
    tasks = tasks.map((task) => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed }; 
        }
        return task;
    });
    renderTasks();
};

// --- 4. THE RENDER FUNCTION (Translating Data to DOM) ---
const renderTasks = () => {
    // 1. SAVE THE DATA TO LOCAL STORAGE FIRST
    localStorage.setItem("savedTasks", JSON.stringify(tasks));

    // Clear the current visual list so we don't get duplicates
    taskList.innerHTML = "";

    // --- PAGINATION MATH ---
    const totalPages = Math.ceil(tasks.length / tasksPerPage) || 1;

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    // 3. Figure out our starting and ending points for .slice()
    const startIndex = (currentPage - 1) * tasksPerPage; 
    const endIndex = startIndex + tasksPerPage;
    

    const tasksToShow = tasks.slice(startIndex, endIndex);
    tasksToShow.forEach((task) => {
        const li = document.createElement("li");
        
        if (task.completed) {
            li.classList.add("completed");
        }

        // Create the text span (Clicking this will toggle the task)
        const span = document.createElement("span");
        span.classList.add("task-text");
        span.innerText = task.text;
        span.addEventListener("click", () => toggleTask(task.id));

        // Create the delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerText = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        // --- NEW: Create the Edit button ---
        const editBtn = document.createElement("button");
        editBtn.classList.add("edit-btn");
        editBtn.innerText = "Edit";
        editBtn.addEventListener("click", () => {
            // 1. Open a prompt window, pre-filled with the current task text
            const updatedText = prompt("Edit your task:", task.text);
            
            // 2. Send the new text to our logic function
            editTask(task.id, updatedText);
        });


        // Put the text and button inside the <li>
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        // Put the <li> inside the <ul> on the screen
        taskList.appendChild(li);
    });
    // --- DRAW THE BUTTONS ---
    renderPaginationControls(totalPages);
};

const renderPaginationControls = (totalPages) => {
    // Clear the old buttons
    paginationControls.innerHTML = "";

    if (totalPages <= 1) return;

    // Create Previous Button
    const prevBtn = document.createElement("button");
    prevBtn.innerText = "Previous";
    prevBtn.disabled = currentPage === 1; 
    prevBtn.addEventListener("click", () => {
        currentPage--;      
        renderTasks();
    });

    // Create Page Info Text
    const pageInfo = document.createElement("span");
    pageInfo.classList.add("page-info");
    pageInfo.innerText = `Page ${currentPage} of ${totalPages}`;

    // Create Next Button
    const nextBtn = document.createElement("button");
    nextBtn.innerText = "Next";
    nextBtn.disabled = currentPage === totalPages; 
    nextBtn.addEventListener("click", () => {
        currentPage++;     
        renderTasks();
    });

    // Attach them all to the HTML
    paginationControls.appendChild(prevBtn);
    paginationControls.appendChild(pageInfo);
    paginationControls.appendChild(nextBtn);
};


// --- 5. EVENT LISTENERS (The Triggers) ---
addTaskBtn.addEventListener("click", () => {
    addTask(taskInput.value);
    taskInput.value = ""; 
});

// Allow hitting "Enter" key to add a task too
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask(taskInput.value);
        taskInput.value = ""; 
    }
});

renderTasks();