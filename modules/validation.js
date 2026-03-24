const MIN_LENGTH = 3;
const MAX_LENGTH = 100;

export function validateTaskInput(value) {
  const normalized = value.trim();
  return normalized.length >= MIN_LENGTH && normalized.length <= MAX_LENGTH;
}

export function getValidationMessage(value) {
  const normalized = value.trim();

  if (normalized.length === 0) {
    return 'Task cannot be empty.';
  }

  if (normalized.length < MIN_LENGTH) {
    return `Task must be at least ${MIN_LENGTH} characters.`;
  }

  if (normalized.length > MAX_LENGTH) {
    return `Task must be at most ${MAX_LENGTH} characters.`;
  }

  return '';
}

export function showError(inputEl, errorEl, message) {
  inputEl.classList.add('input-error');
  inputEl.setAttribute('aria-invalid', 'true');
  errorEl.textContent = message;
  errorEl.classList.remove('hidden');
}

export function hideError(inputEl, errorEl) {
  inputEl.classList.remove('input-error');
  inputEl.removeAttribute('aria-invalid');
  errorEl.textContent = '';
  errorEl.classList.add('hidden');
}
