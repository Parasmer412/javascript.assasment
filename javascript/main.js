// Access DOM elements
const input = document.getElementById('todoInput');
const button = document.getElementById('addBtn');
const list = document.getElementById('todoList');

// Load initial todos from cookies
window.addEventListener('load', () => {
  const savedTodos = getCookie('todos');
  if (savedTodos) {
    const todoArray = JSON.parse(savedTodos);
    todoArray.forEach(todo => addTodoToDOM(todo));
  }
});

// Add click event to button
button.addEventListener('click', () => {
  const newTodo = input.value.trim();
  if (newTodo !== '') {
    addTodoToDOM(newTodo);
    saveToCookies(newTodo);
    input.value = '';
  }
});

// Function to add new list item
function addTodoToDOM(todoText) {
  const li = document.createElement('li');
  li.textContent = todoText;
  list.appendChild(li);
}

// Save todos in cookies
function saveToCookies(newTodo) {
  let todos = getCookie('todos');
  let todoArray = todos ? JSON.parse(todos) : [];
  todoArray.push(newTodo);
  document.cookie = 'todos=${JSON.stringify(todoArray)};path=/; max-age=86400';
}

// Function to get cookie by name
function getCookie(name) {
  const cookies = document.cookie.split('; ');
  for (let cookie of cookies) {
    const [key, val] = cookie.split('=');
    if (key === name) return val;
  }
  return null;
}