const storageKey = 'daylist.tasks.v1';
let tasks = [];
let editing = null;
const notice = document.querySelector('#notice');
const input = document.querySelector('#task-input');
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.id === 'string' && typeof t.text === 'string' && typeof t.done === 'boolean');
} catch {
  notice.textContent = 'Saved tasks could not be loaded in this browser.';
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(tasks)); }
  catch { notice.textContent = 'Browser storage is unavailable. Changes will last only until refresh.'; }
}
function makeButton(text, action, className = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.className = className;
  button.addEventListener('click', action);
  return button;
}
function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}
function update() { save(); render(); }
function render() {
  for (const done of [false, true]) {
    const id = done ? 'completed' : 'pending';
    const list = document.querySelector('#' + id);
    const items = tasks.filter(task => task.done === done);
    document.querySelector('#' + id + '-count').textContent = items.length + ' ' + id;
    list.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = done ? 'Completed tasks will appear here.' : 'All clear. Add a task to get started.';
      list.append(empty);
    }
    items.forEach(task => {
      const row = document.createElement('li');
      row.className = 'task' + (done ? ' completed' : '');
      if (editing === task.id) {
        const form = document.createElement('form');
        form.className = 'edit-form';
        const field = document.createElement('input');
        field.value = task.text; field.maxLength = 160; field.required = true;
        field.setAttribute('aria-label', 'Edit task text');
        const actions = document.createElement('div');
        actions.className = 'actions';
        const submit = document.createElement('button');
        submit.type = 'submit'; submit.textContent = 'Save';
        actions.append(submit, makeButton('Cancel', () => { editing = null; render(); }));
        form.append(field, actions);
        form.addEventListener('submit', event => {
          event.preventDefault();
          const text = field.value.trim();
          if (!text) { field.setCustomValidity('Enter a task name.'); field.reportValidity(); return; }
          task.text = text; editing = null; update();
        });
        field.addEventListener('input', () => field.setCustomValidity(''));
        row.append(form);
        requestAnimationFrame(() => { field.focus(); field.select(); });
      } else {
        const title = document.createElement('div');
        title.className = 'task-text'; title.textContent = task.text;
        const stamp = document.createElement('p');
        stamp.className = 'timestamp';
        stamp.textContent = 'Added ' + formatDate(task.created) + (done && task.completed ? ' · Completed ' + formatDate(task.completed) : '');
        const actions = document.createElement('div');
        actions.className = 'actions';
        actions.append(
          makeButton(done ? 'Mark Pending' : 'Mark Complete', () => {
            task.done = !task.done; task.completed = task.done ? new Date().toISOString() : null; update();
          }),
          makeButton('Edit', () => { editing = task.id; render(); }),
          makeButton('Delete', () => { tasks = tasks.filter(t => t.id !== task.id); update(); }, 'delete')
        );
        row.append(title, stamp, actions);
      }
      list.append(row);
    });
  }
}
document.querySelector('#add-form').addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) { notice.textContent = 'Enter a task name.'; return; }
  notice.textContent = '';
  const id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  tasks.unshift({ id, text, done: false, created: new Date().toISOString(), completed: null });
  input.value = ''; editing = null; update(); input.focus();
});
render();
