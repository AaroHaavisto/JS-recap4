// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

const ul = document.getElementById('todo-list');
const addBtn = document.getElementById('add-btn');
const modal = document.getElementById('modal');
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');

function renderTodoList() {
  ul.innerHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];

    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'todo-' + todo.id;
    checkbox.checked = todo.completed;

    checkbox.addEventListener('change', function () {
      todo.completed = checkbox.checked;
      console.log(todoList);
    });

    const label = document.createElement('label');
    label.htmlFor = 'todo-' + todo.id;
    label.textContent = todo.task;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', function () {
      for (let j = 0; j < todoList.length; j++) {
        if (todoList[j].id === todo.id) {
          todoList.splice(j, 1);
          break;
        }
      }

      ul.removeChild(li);
      console.log(todoList);
    });

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);

    ul.appendChild(li);
  }
}

addBtn.addEventListener('click', function () {
  modal.style.display = 'block';
});

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const newText = input.value;

  if (newText !== '') {
    const newTodo = {
      id: Date.now(),
      task: newText,
      completed: false,
    };

    todoList.push(newTodo);
    console.log(todoList);

    renderTodoList();

    input.value = '';
    modal.style.display = 'none';
  }
});

renderTodoList();
