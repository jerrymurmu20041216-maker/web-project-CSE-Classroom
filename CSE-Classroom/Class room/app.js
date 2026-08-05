

const BANNER_COLORS = [
  ['#188038', '#2e9e4f'],
  ['#1a73e8', '#4d94ff'],
  ['#e37400', '#f4a13b'],
  ['#9334e6', '#c58af9'],
  ['#d93025', '#f28b82'],
  ['#039be5', '#4fc3f7'],
];

function randomCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s.slice(0, 3) + s.slice(3);
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

let state = {
  classes: [],
  currentClassId: null,
  view: 'home', 
  gridView: 'grid',
};


const $ = (sel) => document.querySelector(sel);
const classesGrid = $('#classesGrid');
const emptyState = $('#emptyState');
const homeView = $('#homeView');
const classView = $('#classView');
const toastEl = $('#toast');


function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
}


function renderHome() {
  classesGrid.innerHTML = '';
  if (state.classes.length === 0) {
    emptyState.hidden = false;
    classesGrid.hidden = true;
    return;
  }
  emptyState.hidden = true;
  classesGrid.hidden = false;

  state.classes.forEach(cls => {
    const card = document.createElement('div');
    card.className = 'class-card';
    card.innerHTML = `
      <div class="card-banner" style="background:linear-gradient(135deg, ${cls.color[0]}, ${cls.color[1]})">
        <span class="card-title">${escapeHtml(cls.name)}</span>
        <span class="card-section">${escapeHtml(cls.section || '')}</span>
        <button class="card-menu" data-id="${cls.id}" title="Class options">
          <svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>
        </button>
        <div class="card-avatar">${initials(cls.teacher)}</div>
      </div>
      <div class="card-body" data-open="${cls.id}">${escapeHtml(cls.teacher)}</div>
      <div class="card-footer">
        <button title="Class folder" data-open="${cls.id}">
          <svg viewBox="0 0 24 24"><path d="M3 7h6l2 3h10v9H3z"/></svg>
        </button>
        <button title="View classwork" data-open="${cls.id}">
          <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
        </button>
      </div>
    `;
    classesGrid.appendChild(card);
  });
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s == null ? '' : s;
  return d.innerHTML;
}

classesGrid.addEventListener('click', (e) => {
  const menuBtn = e.target.closest('.card-menu');
  if (menuBtn) {
    e.stopPropagation();
    openCardContext(menuBtn, menuBtn.dataset.id);
    return;
  }
  const opener = e.target.closest('[data-open]');
  if (opener) openClass(opener.dataset.open);
});

let activeContext = null;
function openCardContext(anchorBtn, classId) {
  closeCardContext();
  const menu = document.createElement('div');
  menu.className = 'card-context';
  menu.innerHTML = `
    <button data-act="archive">Archive</button>
    <button data-act="copy">Copy class code</button>
    <button data-act="delete">Delete class</button>
  `;
  document.body.appendChild(menu);
  const rect = anchorBtn.getBoundingClientRect();
  menu.style.top = rect.bottom + window.scrollY + 4 + 'px';
  menu.style.left = Math.min(rect.left, window.innerWidth - 180) + 'px';
  activeContext = menu;

  menu.addEventListener('click', (ev) => {
    const act = ev.target.closest('button')?.dataset.act;
    if (!act) return;
    const cls = state.classes.find(c => c.id === classId);
    if (act === 'delete') {
      state.classes = state.classes.filter(c => c.id !== classId);
      renderHome();
      toast('Class deleted');
    } else if (act === 'copy') {
      toast(`Class code: ${cls.code}`);
    } else if (act === 'archive') {
      toast('Class archived');
    }
    closeCardContext();
  });

  setTimeout(() => document.addEventListener('click', closeCardContextOnce), 0);
}
function closeCardContextOnce(e) {
  if (activeContext && !activeContext.contains(e.target)) closeCardContext();
}
function closeCardContext() {
  if (activeContext) {
    activeContext.remove();
    activeContext = null;
    document.removeEventListener('click', closeCardContextOnce);
  }
}

function showHome() {
  state.view = 'home';
  state.currentClassId = null;
  homeView.hidden = false;
  classView.hidden = true;
  document.querySelectorAll('.side-item').forEach(i => i.classList.remove('active'));
  document.querySelector('.side-item[data-view="home"]').classList.add('active');
  renderHome();
}

function openClass(id) {
  state.view = 'class';
  state.currentClassId = id;
  homeView.hidden = true;
  classView.hidden = false;
  renderClass();
}

$('.side-item[data-view="home"]').addEventListener('click', showHome);
$('.brand').addEventListener('click', showHome);
document.querySelectorAll('.side-item:not([data-view="home"])').forEach(item => {
  item.addEventListener('click', () => toast('This section is just for show in this demo.'));
});


function currentClass() {
  return state.classes.find(c => c.id === state.currentClassId);
}

function renderClass() {
  const cls = currentClass();
  if (!cls) return showHome();

  $('#classTitle').textContent = cls.name;
  $('#classSection').textContent = [cls.section, cls.subject, cls.room].filter(Boolean).join(' • ');
  $('#classBanner').style.background = `linear-gradient(135deg, ${cls.color[0]}, ${cls.color[1]})`;
  $('#classCodeDisplay').textContent = cls.code;

  renderStream();
  renderClasswork();
  renderPeople();
}

function renderStream() {
  const cls = currentClass();
  const feed = $('#streamFeed');
  feed.innerHTML = '';
  [...cls.stream].reverse().forEach(item => {
    const div = document.createElement('div');
    div.className = 'stream-item' + (item.type === 'assignment' ? ' assignment' : '');
    div.innerHTML = `
      <div class="stream-item-head">
        <div class="avatar small">${initials(item.author)}</div>
        <div><strong>${escapeHtml(item.author)}</strong><br><span>${escapeHtml(item.time)}</span></div>
      </div>
      <p>${escapeHtml(item.text)}</p>
    `;
    feed.appendChild(div);
  });
}

function renderClasswork() {
  const cls = currentClass();
  const list = $('#classworkList');
  list.innerHTML = '';
  if (cls.classwork.length === 0) {
    list.innerHTML = `<p style="color:var(--ink-soft);font-size:14px;">No classwork posted yet.</p>`;
    return;
  }
  cls.classwork.forEach(w => {
    const div = document.createElement('div');
    div.className = 'classwork-item';
    div.innerHTML = `
      <div class="classwork-icon">
        <svg viewBox="0 0 24 24"><path d="M9 12h6M9 16h6M9 8h6"/><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
      </div>
      <div>
        <div class="classwork-item-title">${escapeHtml(w.title)}</div>
        <div class="classwork-item-sub">${escapeHtml(w.type)} · ${escapeHtml(w.due)}${w.points && w.points !== '—' ? ' · ' + escapeHtml(w.points) + ' points' : ''}</div>
      </div>
    `;
    list.appendChild(div);
  });
}

function renderPeople() {
  const cls = currentClass();
  $('#teacherRow').innerHTML = `
    <div class="person-row"><div class="avatar small">${initials(cls.teacher)}</div>${escapeHtml(cls.teacher)}</div>
  `;
  $('#studentCount').textContent = cls.students.length ? `(${cls.students.length})` : '';
  const row = $('#studentRow');
  row.innerHTML = cls.students.length
    ? cls.students.map(s => `<div class="person-row"><div class="avatar small">${initials(s)}</div>${escapeHtml(s)}</div>`).join('')
    : `<p style="color:var(--ink-soft);font-size:14px;">No students enrolled yet.</p>`;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    $('#' + btn.dataset.tab + 'Tab').classList.add('active');
  });
});


$('#announceBox').addEventListener('click', () => {
  $('#announceBox').hidden = true;
  $('#announceEditor').hidden = false;
  $('#announceTextarea').focus();
});
$('#announceCancel').addEventListener('click', () => {
  $('#announceTextarea').value = '';
  $('#announceEditor').hidden = true;
  $('#announceBox').hidden = false;
});
$('#announcePost').addEventListener('click', () => {
  const text = $('#announceTextarea').value.trim();
  if (!text) return;
  const cls = currentClass();
  cls.stream.push({ type: 'announcement', author: 'Alex Rivera (you)', time: 'Just now', text });
  $('#announceTextarea').value = '';
  $('#announceEditor').hidden = true;
  $('#announceBox').hidden = false;
  renderStream();
  toast('Posted to stream');
});


$('#classMenuBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  openCardContext(e.currentTarget, currentClass().id);
});

const addBtn = $('#addBtn');
const addMenu = $('#addMenu');
addBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const rect = addBtn.getBoundingClientRect();
  addMenu.style.top = rect.bottom + 8 + 'px';
  addMenu.style.right = (window.innerWidth - rect.right) + 'px';
  addMenu.hidden = !addMenu.hidden;
});
document.addEventListener('click', (e) => {
  if (!addMenu.hidden && !addMenu.contains(e.target) && e.target !== addBtn) addMenu.hidden = true;
});
addMenu.addEventListener('click', (e) => {
  const action = e.target.closest('button')?.dataset.action;
  if (!action) return;
  addMenu.hidden = true;
  if (action === 'join') openModal('joinOverlay');
  if (action === 'create') openModal('createOverlay');
});

function openModal(id) {
  $('#' + id).hidden = false;
}
function closeModal(id) {
  $('#' + id).hidden = true;
}
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.hidden = true;
  });
});

$('#joinConfirmBtn').addEventListener('click', () => {
  const code = $('#joinCodeInput').value.trim();
  if (!code) { toast('Enter a class code'); return; }
  const match = state.classes.find(c => c.code.toLowerCase() === code.toLowerCase());
  $('#joinCodeInput').value = '';
  closeModal('joinOverlay');
  if (match) {
    toast(`You're already a member of ${match.name}`);
  } else {
    const color = BANNER_COLORS[Math.floor(Math.random() * BANNER_COLORS.length)];
    const newCls = {
      id: 'c' + Date.now(),
      name: 'New Class',
      section: 'Joined via code',
      subject: '',
      room: '',
      teacher: 'Unknown Teacher',
      code,
      color,
      students: [user.name],
      stream: [{ type: 'announcement', author: 'System', time: 'Just now', text: 'You joined this class.' }],
      classwork: [],
    };
    state.classes.push(newCls);
    renderHome();
    toast('Joined class');
  }
});


$('#createConfirmBtn').addEventListener('click', () => {
  const name = $('#createNameInput').value.trim();
  if (!name) { toast('Class name is required'); return; }
  const color = BANNER_COLORS[state.classes.length % BANNER_COLORS.length];
  const newCls = {
    id: 'c' + Date.now(),
    name,
    section: $('#createSectionInput').value.trim(),
    subject: $('#createSubjectInput').value.trim(),
    room: $('#createRoomInput').value.trim(),
    teacher: "Teacher",
    code: randomCode(),
    color,
    students: [],
    stream: [],
    classwork: [],
  };
  state.classes.push(newCls);
  ['createNameInput', 'createSectionInput', 'createSubjectInput', 'createRoomInput'].forEach(id => $('#' + id).value = '');
  closeModal('createOverlay');
  renderHome();
  toast('Class created');
});


$('#createWorkBtn').addEventListener('click', () => openModal('workOverlay'));
$('#workConfirmBtn').addEventListener('click', () => {
  const title = $('#workTitleInput').value.trim();
  if (!title) { toast('Title is required'); return; }
  const points = $('#workPointsInput').value.trim();
  const cls = currentClass();
  cls.classwork.push({ title, points: points || '—', due: 'No due date', type: 'Assignment' });
  cls.stream.push({ type: 'assignment', author: cls.teacher, time: 'Just now', text: `New assignment posted: ${title}` });
  ['workTitleInput', 'workDescInput', 'workPointsInput'].forEach(id => $('#' + id).value = '');
  closeModal('workOverlay');
  renderClasswork();
  renderStream();
  toast('Assignment created');
});

$('#viewToggleBtn').addEventListener('click', () => {
  state.gridView = state.gridView === 'grid' ? 'list' : 'grid';
  classesGrid.style.gridTemplateColumns = state.gridView === 'list' ? '1fr' : '';
  toast(state.gridView === 'grid' ? 'Grid view' : 'List view');
});

$('#menuBtn').addEventListener('click', () => {
  $('#sidebar').classList.toggle('open');
});

$('#searchInput').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll('.class-card').forEach((card, i) => {
    const cls = state.classes[i];
    card.style.display = cls.name.toLowerCase().includes(q) || (cls.teacher || '').toLowerCase().includes(q) ? '' : 'none';
  });
});

 
showHome();