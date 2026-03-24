import { loadTasks, saveTasks, loadTheme, saveTheme } from './modules/storage.js';
import { renderTaskList, renderStats, renderEditMode } from './modules/render.js';
import { validateTaskInput, getValidationMessage, showError, hideError } from './modules/validation.js';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const errorMsg = document.getElementById('error-msg');
const taskList = document.getElementById('task-list');
const clearCompletedBtn = document.getElementById('clear-completed');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const themeToggleBtn = document.getElementById('theme-toggle');
const toast = document.getElementById('toast');

let tasks = sanitizeTasks(loadTasks());
let currentFilter = 'all';
let toastTimer;

function sanitizeTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) {
    return [];
  }

  return rawTasks
    .filter((task) => task && typeof task.text === 'string')
    .map((task) => ({
      id: Number(task.id) || Date.now() + Math.floor(Math.random() * 10000),
      text: task.text.trim(),
      completed: Boolean(task.completed),
      createdAt: typeof task.createdAt === 'string' ? task.createdAt : new Date().toISOString()
    }))
    .filter((task) => task.text.length > 0);
}

function createTask(text) {
  return {
    id: Date.now() + Math.floor(Math.random() * 10000),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
}

function setTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  document.body.dataset.theme = normalized;
  themeToggleBtn.textContent = normalized === 'dark' ? 'Light Mode' : 'Dark Mode';
  saveTheme(normalized);
}

function initTheme() {
  setTheme(loadTheme());
}

function showToast(message, type = 'info') {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast ${type} show`;
  toastTimer = setTimeout(() => {
    toast.className = 'toast';
  }, 2200);
}

function syncUI() {
  renderTaskList(taskList, tasks, currentFilter);
  renderStats(tasks);
  saveTasks(tasks);
}

function setFilter(filter) {
  currentFilter = filter;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  renderTaskList(taskList, tasks, currentFilter);
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const value = taskInput.value;
  if (!validateTaskInput(value)) {
    showError(taskInput, errorMsg, getValidationMessage(value));
    return;
  }

  hideError(taskInput, errorMsg);
  tasks.unshift(createTask(value));
  taskForm.reset();
  syncUI();
  taskInput.focus();
  showToast('Task added', 'success');
});

taskInput.addEventListener('input', () => {
  const value = taskInput.value;

  if (value.trim().length === 0) {
    hideError(taskInput, errorMsg);
    return;
  }

  if (!validateTaskInput(value)) {
    showError(taskInput, errorMsg, getValidationMessage(value));
    return;
  }

  hideError(taskInput, errorMsg);
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setFilter(button.dataset.filter || 'all');
  });
});

clearCompletedBtn.addEventListener('click', () => {
  const completedCount = tasks.filter((task) => task.completed).length;

  if (completedCount === 0) {
    showToast('No completed tasks to clear', 'info');
    return;
  }

  const confirmed = window.confirm(`Delete ${completedCount} completed task${completedCount > 1 ? 's' : ''}?`);
  if (!confirmed) {
    return;
  }

  tasks = tasks.filter((task) => !task.completed);
  syncUI();
  showToast('Completed tasks cleared', 'error');
});

themeToggleBtn.addEventListener('click', () => {
  const next = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

taskList.addEventListener('click', (event) => {
  const target = event.target;
  const taskEl = target.closest('.task');
  if (!taskEl) {
    return;
  }

  const taskId = Number(taskEl.dataset.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex < 0) {
    return;
  }

  if (target.classList.contains('task-checkbox')) {
    tasks[taskIndex].completed = target.checked;
    syncUI();
    showToast(target.checked ? 'Task completed' : 'Task reopened', target.checked ? 'success' : 'info');
    return;
  }

  if (target.classList.contains('delete-btn')) {
    const confirmed = window.confirm('Delete this task permanently?');
    if (!confirmed) {
      return;
    }

    tasks.splice(taskIndex, 1);
    syncUI();
    showToast('Task deleted', 'error');
    return;
  }

  if (target.classList.contains('edit-btn')) {
    renderEditMode(taskEl, tasks[taskIndex].text);
    return;
  }

  if (target.classList.contains('cancel-btn')) {
    renderTaskList(taskList, tasks, currentFilter);
    return;
  }

  if (target.classList.contains('save-btn')) {
    const editInput = taskEl.querySelector('.task-edit-input');
    if (!editInput) {
      return;
    }

    if (!validateTaskInput(editInput.value)) {
      editInput.classList.add('input-error');
      showToast(getValidationMessage(editInput.value), 'error');
      return;
    }

    tasks[taskIndex].text = editInput.value.trim();
    syncUI();
    showToast('Task updated', 'info');
  }
});

taskList.addEventListener('keydown', (event) => {
  const target = event.target;
  if (!target.classList.contains('task-edit-input')) {
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    const saveButton = target.closest('.task')?.querySelector('.save-btn');
    if (saveButton) {
      saveButton.click();
    }
    return;
  }

  if (event.key === 'Escape') {
    renderTaskList(taskList, tasks, currentFilter);
  }
});

initTheme();
syncUI();
