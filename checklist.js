const checks = [...document.querySelectorAll('[data-check]')];
const progress = document.querySelector('#check-progress');
const reset = document.querySelector('#reset-checks');
const storageKey = 'x5-onboarding-handoff';

function updateProgress() {
  const selected = checks.filter(check => check.checked).map(check => check.dataset.check);
  progress.textContent = `Отмечено ${selected.length} из ${checks.length}`;
  reset.hidden = selected.length === 0;
  try {
    localStorage.setItem(storageKey, JSON.stringify(selected));
  } catch {
    // The checklist still works for the current visit when storage is unavailable.
  }
}

try {
  const selected = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(selected)) {
    checks.forEach(check => { check.checked = selected.includes(check.dataset.check); });
  }
} catch {
  // Start with an empty checklist when saved state cannot be read.
}

checks.forEach(check => check.addEventListener('change', updateProgress));
reset.addEventListener('click', () => {
  checks.forEach(check => { check.checked = false; });
  updateProgress();
  checks[0]?.focus();
});
updateProgress();
