const apiBase = '/api/events';

async function fetchEvents() {
  const res = await fetch(apiBase);
  return res.json();
}

function showAlert(message, type = 'success'){
  const p = document.createElement('div');
  p.className = `alert alert-${type}`;
  p.textContent = message;
  const ph = document.getElementById('alertPlaceholder');
  ph.innerHTML = '';
  ph.appendChild(p);
  setTimeout(()=>ph.innerHTML='',3000);
}

function rowClassForStatus(status){
  if(status === 'COMPLETED') return 'table-secondary';
  if(status === 'ONGOING') return 'table-warning';
  return '';
}

async function renderTable(filterStatus = '', search = ''){
  let events = await fetchEvents();
  if(search) events = events.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
  if(filterStatus) events = events.filter(e => e.status === filterStatus);
  const tbody = document.querySelector('#eventsTable tbody');
  tbody.innerHTML = '';
  events.forEach(e => {
    const tr = document.createElement('tr');
    tr.className = rowClassForStatus(e.status);
    tr.innerHTML = `
      <td>${e.name}</td>
      <td>${e.eventDate}</td>
      <td>${e.location || ''}</td>
      <td>${e.maxParticipants}</td>
      <td>${e.registeredCount}</td>
      <td>${e.status}</td>
      <td>
        <button class="btn btn-sm btn-success me-1" onclick="register(${e.id})">Register</button>
        <button class="btn btn-sm btn-primary me-1" onclick="edit(${e.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="removeEvent(${e.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function register(id){
  try{
    const res = await fetch(`${apiBase}/${id}/register`,{method:'POST'});
    if(!res.ok) throw await res.json();
    showAlert('Registered successfully');
    renderTable(document.getElementById('filterSelect').value, document.getElementById('searchInput').value);
  } catch(err){
    showAlert(err.error || 'Could not register', 'danger');
  }
}

async function edit(id){
  const res = await fetch(`${apiBase}/${id}`);
  const e = await res.json();
  document.getElementById('eventId').value = e.id;
  document.getElementById('name').value = e.name;
  document.getElementById('date').value = e.eventDate;
  document.getElementById('location').value = e.location || '';
  document.getElementById('max').value = e.maxParticipants;
  document.getElementById('description').value = e.description || '';
  const modal = new bootstrap.Modal(document.getElementById('eventModal'));
  modal.show();
}

async function removeEvent(id){
  if(!confirm('Delete this event?')) return;
  await fetch(`${apiBase}/${id}`,{method:'DELETE'});
  showAlert('Deleted');
  renderTable(document.getElementById('filterSelect').value, document.getElementById('searchInput').value);
}

document.getElementById('saveBtn').addEventListener('click', async ()=>{
  const id = document.getElementById('eventId').value;
  const payload = {
    name: document.getElementById('name').value,
    eventDate: document.getElementById('date').value,
    location: document.getElementById('location').value,
    maxParticipants: parseInt(document.getElementById('max').value,10),
    description: document.getElementById('description').value
  };
  try{
    let res;
    if(id){
      res = await fetch(`${apiBase}/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    } else {
      res = await fetch(apiBase,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    }
    if(!res.ok){
      const err = await res.json();
      throw err;
    }
    const modalEl = document.getElementById('eventModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
    showAlert('Saved');
    document.getElementById('eventForm').reset();
    renderTable(document.getElementById('filterSelect').value, document.getElementById('searchInput').value);
  }catch(err){
    showAlert(err.error || (err[Object.keys(err)[0]] || 'Validation failed'), 'danger');
  }
});

document.getElementById('searchInput').addEventListener('input', (e)=>{
  renderTable(document.getElementById('filterSelect').value, e.target.value);
});

document.getElementById('filterSelect').addEventListener('change', (e)=>{
  renderTable(e.target.value, document.getElementById('searchInput').value);
});

(function init(){
  renderTable();
})();
