
const list = document.getElementById('task-list');
const form = document.getElementById('task-form');
const statusRegion = document.getElementById('status-region');

async function fetchTasks() {
  const res = await fetch('/api/tasks');
  const data = await res.json();
  renderTasks(data);
}

function renderTasks(tasks) {
  list.innerHTML = '';
  if (tasks.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'Nenhuma tarefa ainda. Adicione a primeira!';
    list.appendChild(li);
    return;
  }
  tasks.forEach(t => {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.setAttribute('data-id', t.id);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.completed;
    checkbox.setAttribute('aria-label', t.completed ? 'Marcar como pendente' : 'Marcar como concluída');
    checkbox.addEventListener('change', () => toggleComplete(t.id, checkbox.checked));

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'task-title';
    title.textContent = t.title;
    const desc = document.createElement('div');
    desc.className = 'task-desc';
    desc.textContent = t.description || '—';
    info.appendChild(title);
    info.appendChild(desc);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = 'Excluir';
    del.addEventListener('click', () => deleteTask(t.id));

    actions.appendChild(del);

    li.appendChild(checkbox);
    li.appendChild(info);
    li.appendChild(actions);

    list.appendChild(li);
  });
}

async function toggleComplete(id, value) {
  await fetch(`/api/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: value })
  });
  announce(value ? 'Tarefa marcada como concluída.' : 'Tarefa marcada como pendente.');
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  announce('Tarefa excluída.');
  fetchTasks();
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const payload = { title: fd.get('title'), description: fd.get('description') };
  const res = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    form.reset();
    announce('Tarefa adicionada com sucesso.');
    fetchTasks();
  } else {
    const err = await res.json();
    announce(err.error || 'Erro ao adicionar.');
  }
});

function announce(msg) {
  statusRegion.textContent = msg;
}

window.addEventListener('DOMContentLoaded', fetchTasks);
