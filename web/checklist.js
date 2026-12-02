const form = document.querySelector('#steps');
const steps = [...form.querySelectorAll('input[type="checkbox"]')];
const count = document.querySelector('#count');
const storageKey = 'graz-msca-pf-2026-checklist-v1';

function updateCount() {
  const complete = steps.filter(step => step.checked).length;
  count.textContent = `${complete} of ${steps.length} steps complete`;
}

try {
  const savedSteps = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(savedSteps)) {
    for (const step of steps) {
      step.checked = savedSteps.includes(step.name);
    }
  }
} catch {
  // The checklist still works when browser storage is unavailable.
}

form.addEventListener('change', () => {
  updateCount();
  const savedSteps = steps.filter(step => step.checked).map(step => step.name);
  try {
    localStorage.setItem(storageKey, JSON.stringify(savedSteps));
  } catch {
    // Progress remains available for the open page.
  }
});

updateCount();
