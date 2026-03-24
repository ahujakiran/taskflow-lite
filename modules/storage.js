const TASK_STORAGE_KEY = 'taskflow_tasks';
const THEME_STORAGE_KEY = 'taskflow_theme';

export function saveTasks(tasks) {
  try {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Unable to save tasks.', error);
  }
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem(TASK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Unable to load tasks.', error);
    return [];
  }
}

export function clearTasks() {
  localStorage.removeItem(TASK_STORAGE_KEY);
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function loadTheme() {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'light' ? 'light' : 'dark';
}
