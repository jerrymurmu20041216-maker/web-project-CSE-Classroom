

document.getElementById('assignmentForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const title = document.getElementById('workTitle').value.trim();
  const desc = document.getElementById('workDesc').value.trim();
  const points = document.getElementById('workPoints').value;
  const due = document.getElementById('workDue').value;
  
  if (!title) {
    alert('Title is required');
    return;
  }
  
  const urlParams = new URLSearchParams(window.location.search);
  const classId = urlParams.get('id') || 'c1';
  
  const classes = JSON.parse(localStorage.getItem('classes')) || [];
  const cls = classes.find(c => c.id === classId);
  
  if (cls) {
    if (!cls.classwork) cls.classwork = [];
    cls.classwork.push({
      title: title,
      instructions: desc,
      points: points || '—',
      due: due || 'No due date',
      type: 'Assignment',
      createdAt: new Date().toISOString()
    });
    
  
    if (!cls.stream) cls.stream = [];
    cls.stream.push({
      type: 'assignment',
      author: JSON.parse(localStorage.getItem('currentUser')).name,
      time: 'Just now',
      text: `New assignment posted: ${title}`
    });
    
    localStorage.setItem('classes', JSON.stringify(classes));
    window.location.href = 'classwork.html?id=' + classId;
  }
});