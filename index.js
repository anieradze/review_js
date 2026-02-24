const body = document.body;

const title = document.createElement("h1");
title.textContent = "JavaScript To-Do List";
body.appendChild(title);

const input = document.createElement("input");
input.placeholder = "Enter a task";
body.appendChild(input);

const addBtn = document.createElement("button");
addBtn.textContent = "Add Task";
body.appendChild(addBtn);

const clearBtn = document.createElement("button");
clearBtn.textContent = "Clear All Tasks";
body.appendChild(clearBtn);

const ul = document.createElement("ul");
body.appendChild(ul);

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    ul.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.textContent = todo.text;
        li.className = todo.done ? "done" : "";

        li.addEventListener("click", () => {
            todos[index].done = !todos[index].done;
            saveTodos();
            renderTodos();
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        li.appendChild(delBtn);
        ul.appendChild(li);
    });
}
function addTask() {
    const text = input.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    saveTodos();
    renderTodos();
    input.value = "";
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", (e) => { if (e.key === "Enter") addTask(); });
clearBtn.addEventListener("click", () => { todos = []; localStorage.removeItem("todos"); renderTodos(); });

renderTodos();