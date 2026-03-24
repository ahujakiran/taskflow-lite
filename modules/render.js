function escapeHTML(text) {
  return text.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function getEmptyStateText(filter) {
  if (filter === 'active') {
    return 'No active tasks. You are all caught up.';
  }

  if (filter === 'completed') {
    return 'No completed tasks yet.';
  }

  return 'No tasks yet. Add your first task above.';
}

export function renderTaskList(listEl, tasks, filter = 'all') {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') {
      return !task.completed;
    }

    if (filter === 'completed') {
      return task.completed;
    }

    return true;
  });

  listEl.innerHTML = '';

  if (filteredTasks.length === 0) {
    listEl.innerHTML = `
      <li class="empty-state">
        <div class="empty-icon" aria-hidden="true">[]</div>
        <p>${getEmptyStateText(filter)}</p>
      </li>
    `;
    return;
  }

  filteredTasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task${task.completed ? ' completed' : ''}`;
    item.dataset.id = String(task.id);

    item.innerHTML = `
      <input
        class="task-checkbox"
        type="checkbox"
        aria-label="Toggle completion"
        ${task.completed ? 'checked' : ''}
      >
      <span class="task-text">${escapeHTML(task.text)}</span>
      <div class="task-actions">
        <button class="edit-btn" type="button" aria-label="Edit task">Edit</button>
        <button class="delete-btn" type="button" aria-label="Delete task">Delete</button>
      </div>
    `;

    listEl.appendChild(item);
  });
}

export function renderStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;

  document.getElementById('total-count').textContent = String(total);
  document.getElementById('active-count').textContent = String(active);
  document.getElementById('completed-count').textContent = String(completed);
}

export function renderEditMode(taskEl, currentText) {
  const textEl = taskEl.querySelector('.task-text');
  const actionsEl = taskEl.querySelector('.task-actions');
  if (!textEl || !actionsEl) {
    return;
  }

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'task-edit-input';
  input.maxLength = 100;
  input.value = currentText;
  input.setAttribute('aria-label', 'Edit task text');

  textEl.replaceWith(input);
  actionsEl.innerHTML = `
    <button class="save-btn" type="button" aria-label="Save task">Save</button>
    <button class="cancel-btn" type="button" aria-label="Cancel edit">Cancel</button>
  `;

  input.focus();
  input.select();
}
