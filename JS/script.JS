let todos = [];

function addTodo() {
  const todoInput = document.getElementById("todoInput").value;
  const dateInput = document.getElementById("dateInput").value;

  if (todoInput === "" || dateInput === "") {
    alert("Please fill task and date");
    return;
  }

  todos.push({
    task: todoInput,
    date: dateInput,
    completed: false
  });

  document.getElementById("todoInput").value = "";
  document.getElementById("dateInput").value = "";

  renderTodo();
}

function renderTodo(filter = "all") {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  let filteredTodos = todos.filter(todo => {
    if (filter === "completed") return todo.completed;
    if (filter === "active") return !todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    list.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    list.innerHTML += `
      <tr>
        <td>${todo.task}</td>
        <td>${todo.date}</td>
        <td>${todo.completed ? "Completed" : "Active"}</td>
        <td>
          <button class="complete" onclick="toggleStatus(${index})">✔</button>
          <button class="delete" onclick="deleteTodo(${index})">✖</button>
        </td>
      </tr>
    `;
  });
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodo(document.getElementById("filterStatus").value);
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodo(document.getElementById("filterStatus").value);
}

function deleteAll() {
  todos = [];
  renderTodo();
}

function filterTodo() {
  const filter = document.getElementById("filterStatus").value;
  renderTodo(filter);
}