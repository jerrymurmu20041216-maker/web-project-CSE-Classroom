
   SCE Classroom - People
   ========================================================= */

const urlParams = new URLSearchParams(window.location.search);
const classId = urlParams.get('id');
const classes = JSON.parse(localStorage.getItem('classes')) || [];
const cls = classes.find(c => c.id === classId);

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

if (cls) {
  document.getElementById('courseTitle').textContent = cls.name;
  document.getElementById('courseSection').textContent = [cls.section, cls.subject, cls.room].filter(Boolean).join(' • ');
  document.getElementById('courseBanner').style.background = `linear-gradient(135deg, ${cls.color[0]}, ${cls.color[1]})`;
  
   
  document.getElementById('teacherRow').innerHTML = `
    <div class="person-row">
      <div class="person-avatar">${initials(cls.teacher)}</div>
      <span>${cls.teacher}</span>
    </div>
  `;
  
  
  const studentRow = document.getElementById('studentRow');
  document.getElementById('studentCount').textContent = cls.students.length ? `(${cls.students.length})` : '';
  
  if (cls.students.length === 0) {
    studentRow.innerHTML = '<p style="color:var(--ink-soft);font-size:14px;">No students enrolled yet.</p>';
  } else {
    studentRow.innerHTML = cls.students.map(s => `
      <div class="person-row">
        <div class="person-avatar">${initials(s)}</div>
        <span>${s}</span>
      </div>
    `).join('');
  }
}